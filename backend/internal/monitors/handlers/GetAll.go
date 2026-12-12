package handlers

import (
	"encoding/json"
	"net/http"
	"pulse/internal/monitors"
	"pulse/internal/monitors/service"
	"pulse/internal/shared/utils"
	"strconv"
)

type Filters = service.Filters

type ResponseSuccessGetAll struct {
	Message string          `json:"Message"`
	Data    []monitors.Site `json:"data"`
}

func (h *Handler) GetAll(w http.ResponseWriter, r *http.Request) {
	w.Header().Add("Content-Type", "application/json")

	limitQuery := r.URL.Query().Get("limit")
	offsetQuery := r.URL.Query().Get("offset")

	limit, errl := strconv.Atoi(limitQuery)
	offset, erro := strconv.Atoi(offsetQuery)

	if errl != nil {
		limit = 0
	}

	if erro != nil {
		offset = 0
	}

	filters := Filters{Limit: limit, Offset: offset}

	sites, err := h.service.GetAllSites(filters)

	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		utils.Error(w, err, "DB_ERROR")
		return
	}

	json.NewEncoder(w).Encode(ResponseSuccessGetAll{Message: "Success Created", Data: sites})
}
