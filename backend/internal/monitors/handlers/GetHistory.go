package handlers

import (
	"encoding/json"
	"errors"
	"net/http"
	"pulse/internal/monitors"
	"pulse/internal/monitors/repository"
	"pulse/internal/shared/utils"
	"strconv"
)

type ResponseSuccessGetHistory struct {
	Message string                  `json:"message"`
	Data    monitors.HistoryMonitor `json:"data"`
}

func (h *Handler) GetHistory(w http.ResponseWriter, r *http.Request) {
	w.Header().Add("Content-Type", "application/json")

	id, err := strconv.Atoi(r.PathValue("id"))

	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		utils.Error(w, err, "PATH_ERROR")
		return
	}

	story, errHistory := h.service.GetHistory(id)

	if errors.Is(errHistory, repository.ErrHistoryNotFound) {
		w.WriteHeader(http.StatusNotFound)
		utils.Error(w, errHistory, "HISTORY_NOT_FOUND_ERROR")
		return
	}

	if errHistory != nil {
		w.WriteHeader(http.StatusBadRequest)
		utils.Error(w, errHistory, "DB_ERROR")
		return
	}

	response := ResponseSuccessGetHistory{Message: "Success Found", Data: story}

	json.NewEncoder(w).Encode(response)
}
