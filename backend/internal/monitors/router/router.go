package router

import (
	"database/sql"
	"net/http"
	"pulse/internal/monitors/handlers"
	"pulse/internal/monitors/repository"
	"pulse/internal/monitors/service"
)

func Router(db *sql.DB) *http.ServeMux {
	repository := repository.NewSQLiteRepository(db)
	service := service.NewService(repository)
	handler := handlers.NewHandler(service)

	mux := http.NewServeMux()

	mux.HandleFunc("POST /", handler.Create)
	mux.HandleFunc("GET /", handler.GetAll)
	mux.HandleFunc("GET /{id}", handler.Get)
	mux.HandleFunc("DELETE /{id}", handler.Delete)

	mux.HandleFunc("GET /history", handler.GetHistories)
	mux.HandleFunc("GET /history/{id}", handler.GetHistory)

	return mux
}
