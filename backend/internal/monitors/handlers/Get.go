package handlers

import (
	"encoding/json"
	"errors"
	"net/http"
	"pulse/internal/monitors"
	"pulse/internal/monitors/repository"
	"pulse/internal/monitors/service"
	"pulse/internal/shared"
	"pulse/internal/shared/utils"
	"strconv"
)

type CreateHistoryData = service.CreateHistoryData

type ResponseSuccessDataGet struct {
	Site    monitors.Site       `json:"site"`
	Monitor service.MonitorData `json:"monitor"`
}

type ResponseSuccessGet struct {
	Message string                 `json:"message"`
	Data    ResponseSuccessDataGet `json:"data"`
}

type ResponseErrorGet struct {
	Error string                 `json:"error"`
	Data  ResponseSuccessDataGet `json:"data"`
}

func (h *Handler) Get(w http.ResponseWriter, r *http.Request) {
	w.Header().Add("Content-Type", "application/json")

	siteId, err := strconv.Atoi(r.PathValue("id"))

	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		utils.Error(w, err, "PATH_ERROR")
		return
	}

	site, errSite := h.service.GetSite(siteId)

	if errors.Is(errSite, repository.ErrSiteNotFound) {
		w.WriteHeader(http.StatusNotFound)
		utils.Error(w, errSite, "SITE_NOT_FOUND_ERROR")
		return
	}

	if errSite != nil {
		w.WriteHeader(http.StatusBadRequest)
		utils.Error(w, errSite, "DB_ERROR")
		return
	}

	client := shared.Client
	monitorData, errMonitor := h.service.GetMonitorData(&client, site.Url)

	responseData := ResponseSuccessDataGet{Site: site, Monitor: monitorData}

	if errMonitor != nil {

		h.service.CreateHistory(CreateHistoryData{
			Latency:     monitorData.Latency,
			IsUp:        false,
			SiteId:      site.Id,
			BytesLength: monitorData.BytesLength,
			StatusCode:  monitorData.StatusCode,
		})
		w.WriteHeader(http.StatusBadGateway)

		responseError := ResponseErrorGet{Error: errMonitor.Error(), Data: responseData}
		json.NewEncoder(w).Encode(responseError)
		return
	}

	h.service.CreateHistory(CreateHistoryData{
		Latency:     monitorData.Latency,
		IsUp:        monitorData.StatusCode < 400,
		SiteId:      site.Id,
		BytesLength: monitorData.BytesLength,
		StatusCode:  monitorData.StatusCode})

	response := ResponseSuccessGet{
		Message: "Success Found",
		Data:    responseData,
	}

	json.NewEncoder(w).Encode(response)
}
