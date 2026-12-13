package handlers

import (
	"encoding/json"
	"errors"
	"net/http"
	"pulse/internal/monitors/repository"
	"pulse/internal/shared/utils"
	"strconv"
)

type ResponseSuccessDataDelete struct {
	Id int `json:"id"`
}

type ResponseSuccessDelete struct {
	Message string                    `json:"message"`
	Data    ResponseSuccessDataDelete `json:"data"`
}

func (h *Handler) Delete(w http.ResponseWriter, r *http.Request) {
	w.Header().Add("Content-Type", "application/json")

	siteId, err := strconv.Atoi(r.PathValue("id"))

	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		utils.Error(w, err, "PATH_ERROR")
		return
	}

	id, errDeleted := h.service.DeleteSite(siteId)

	if errors.Is(errDeleted, repository.ErrDeletedSite) {
		w.WriteHeader(http.StatusNotFound)
		utils.Error(w, errDeleted, "SITE_NOT_FOUND_ERROR")
		return
	}

	if errDeleted != nil {
		w.WriteHeader(http.StatusBadRequest)
		utils.Error(w, errDeleted, "DB_ERROR")
		return
	}

	responseData := ResponseSuccessDataDelete{Id: id}
	response := ResponseSuccessDelete{Message: "Success Deleted", Data: responseData}

	json.NewEncoder(w).Encode(response)
}
