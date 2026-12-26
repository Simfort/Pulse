package main

import (
	"log"
	"net/http"
	"pulse/internal/database"
	"pulse/internal/monitors"
	"pulse/internal/monitors/engine"
	"pulse/internal/monitors/router"
	"pulse/internal/shared"
)

func main() {
	db, err := database.Connect()
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	if _, err := db.Exec(monitors.TABLE_SITE); err != nil {
		log.Fatal(err)
		return
	}
	if _, err := db.Exec(monitors.TABLE_HISTORY_MONITOR); err != nil {
		log.Fatal(err)
		return
	}

	go engine.Loop(db)

	mux := http.NewServeMux()

	monitorsRouter := router.Router(db)

	mux.Handle("/monitors/", http.StripPrefix("/monitors", monitorsRouter))

	handler := shared.CORS(mux)

	log.Fatal(http.ListenAndServe(":3000", handler))
}
