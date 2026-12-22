//go:build ignore

// Pasa los 13 ataques completos de bluetardigrade por su motor real y escribe qué alarma salta con cada paso.
// Es el mismo camino que siguen las pruebas del CI (internal/scenario): nada se ejecuta en ningún equipo.
//
// Cómo repetirlo: copia este fichero en una copia del repositorio como cmd/volcado/main.go, quita la línea «go:build» y
//   go run ./cmd/volcado <salida.json>        (después: python tools/ataques.py)
package main

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"

	"github.com/Ruby570bocadito/bluetardigrade/internal/rules"
	"github.com/Ruby570bocadito/bluetardigrade/internal/scenario"
)

type alerta struct {
	ID       string `json:"id"`
	Nombre   string `json:"nombre"`
	Gravedad string `json:"gravedad"`
}
type paso struct {
	Tipo    string   `json:"tipo"`
	Equipo  string   `json:"equipo"`
	Orden   string   `json:"orden,omitempty"`
	Fichero string   `json:"fichero,omitempty"`
	Clave   string   `json:"clave,omitempty"`
	Valor   string   `json:"valor,omitempty"`
	Alertas []alerta `json:"alertas"`
}
type ataque struct {
	ID     string `json:"id"`
	Nombre string `json:"nombre"`
	Cumple bool   `json:"cumple"`
	Pasos  []paso `json:"pasos"`
}

func carga(f string) []*scenario.Scenario {
	l, err := scenario.LoadFile(filepath.Join("scenarios", "chains", f))
	if err != nil {
		panic(err)
	}
	return l
}

func main() {
	eng, err := rules.LoadDir("rules")
	if err != nil {
		panic(err)
	}
	var todo []ataque
	for _, f := range []string{"kill-chains.yaml", "campaigns.yaml", "lateral.yaml"} {
		for k := range carga(f) {
			var a ataque
			antes := 0
			n := len(carga(f)[k].Events)
			for hasta := 1; hasta <= n; hasta++ { // se añade un paso cada vez: lo nuevo que salta es suyo
				sc := carga(f)[k]
				sc.Events = sc.Events[:hasta]
				rn := &scenario.Runner{Rules: eng, SeqDir: "sequences"}
				res, err := rn.Run(sc)
				if err != nil {
					panic(err)
				}
				ev := sc.Events[hasta-1].Event
				p := paso{Tipo: ev.Type, Equipo: ev.Host, Alertas: []alerta{}}
				if ev.Process != nil {
					p.Orden = ev.Process.CommandLine
				}
				if ev.File != nil {
					p.Fichero = ev.File.Path
				}
				if ev.Registry != nil {
					p.Clave, p.Valor = ev.Registry.Key, ev.Registry.ValueName+" = "+ev.Registry.Value
				}
				for _, x := range res.Alerts[antes:] {
					p.Alertas = append(p.Alertas, alerta{x.RuleID, x.RuleName, string(x.Severity)})
				}
				antes = len(res.Alerts)
				a.ID, a.Nombre, a.Cumple = sc.Expected[0].RuleID, sc.Name, res.Satisfied()
				a.Pasos = append(a.Pasos, p)
			}
			todo = append(todo, a)
		}
	}
	b, _ := json.MarshalIndent(todo, "", " ")
	if err := os.WriteFile(os.Args[1], b, 0o644); err != nil {
		panic(err)
	}
	fmt.Println(len(todo), "ataques")
}
