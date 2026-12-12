package utils

import (
	"encoding/json"
	"io"
)

type ResponseErrorData struct {
	StatusText string `json:"status_text"`
}

type ResponseError struct {
	Error string            `json:"error"`
	Data  ResponseErrorData `json:"data"`
}

func Error(w io.Writer, err error, statusText string) {
	json.NewEncoder(w).Encode(ResponseError{Error: err.Error(), Data: ResponseErrorData{StatusText: statusText}})
}
