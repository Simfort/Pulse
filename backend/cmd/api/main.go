package main

import (
	"log"
	"net/http"
	"pulse/internal/database"
	"pulse/internal/monitors"
	"pulse/internal/monitors/router"
	"pulse/internal/shared"
)

func main() {
	db, err := database.Connect()

	if _, err := db.Exec(monitors.TABLE); err != nil {
		log.Fatal(err)
		return
	}

	if err != nil {
		log.Fatal(err)
		return
	}

	mux := http.NewServeMux()

	monitorsRouter := router.Router(db)

	mux.Handle("/monitors/", http.StripPrefix("/monitors", monitorsRouter))

	handler := shared.CORS(mux)

	log.Fatal(http.ListenAndServe(":3000", handler))
}
