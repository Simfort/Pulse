package service

import (
	"io"
	"net/http"
	"time"
)

type MonitorData struct {
	Latency       float64   `json:"latency"`
	BytesLength   int64     `json:"bytes_length"`
	ContentLength int64     `json:"content_length"`
	StartTime     time.Time `json:"start_time"`
	StatusCode    int       `json:"status_code"`
}

func (s *Service) GetMonitorData(client *http.Client, url string) (MonitorData, error) {
	var result MonitorData

	result.StartTime = time.Now()

	start := time.Now()

	resp, err := client.Get(url)

	result.StatusCode = resp.StatusCode

	if err != nil {
		return result, err
	}

	defer resp.Body.Close()

	latency := time.Since(start)
	result.Latency = float64(latency.Microseconds()) / 1000

	data, errRead := io.ReadAll(resp.Body)

	if errRead != nil {
		return result, errRead
	}

	result.BytesLength = int64(len(data))
	result.ContentLength = resp.ContentLength

	return result, nil
}
