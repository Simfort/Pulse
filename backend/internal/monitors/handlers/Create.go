package handlers

import (
	"encoding/json"
	"net/http"
	"pulse/internal/monitors/service"
	"pulse/internal/shared/utils"
)

type CreateData = service.CreateSiteData

type ResponseSuccessDataCreate struct {
	Id int `json:"id"`
}

type ResponseSuccessCreate struct {
	Message string                    `json:"message"`
	Data    ResponseSuccessDataCreate `json:"data"`
}

func (h *Handler) Create(w http.ResponseWriter, r *http.Request) {
	w.Header().Add("Content-Type", "application/json")
	var data CreateData

	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		utils.Error(w, err, "JSON_ERROR")
		return
	}

	siteId, err := h.service.CreateSite(data)

	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		utils.Error(w, err, "DB_ERROR")
		return
	}

	json.NewEncoder(w).Encode(ResponseSuccessCreate{Message: "Success Created", Data: ResponseSuccessDataCreate{Id: siteId}})
}
