package main

import (
	"log"
	"net/http"
	"pulse/internal/database"
	"pulse/internal/monitors"
	"pulse/internal/monitors/router"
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

	mux.Handle("/monitors/", http.StripPrefix("/monitors", router.Router(db)))

	http.ListenAndServe(":3000", mux)
}
