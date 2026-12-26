package handlers

import (
	"encoding/json"
	"net/http"
	"pulse/internal/monitors"
	"pulse/internal/shared/utils"
	"strconv"
)

type ResponseSuccessGetHistories struct {
	Message string                    `json:"message"`
	Data    []monitors.HistoryMonitor `json:"data"`
}

func (h *Handler) GetHistories(w http.ResponseWriter, r *http.Request) {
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

	filters := monitors.Filters{Limit: limit, Offset: offset}

	histories, err := h.service.GetHistories(filters)

	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		utils.Error(w, err, "DB_ERROR")
		return
	}

	json.NewEncoder(w).Encode(ResponseSuccessGetHistories{Message: "Success Found", Data: histories})
}
