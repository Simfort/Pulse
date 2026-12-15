package repository

type CreateHistoryData struct {
	SiteId      int     `json:"site_id"`
	Latency     float64 `json:"latency"`
	BytesLength int64   `json:"bytes_length"`
	StatusCode  int     `json:"status_code"`
	IsUp        bool    `json:"is_up"`
}

func (r *Repository) CreateHistory(data CreateHistoryData) (int, error) {
	query := `
	INSERT INTO monitor_checks (site_id,latency,bytes_length,status_code,is_up)
	VALUES(?,?,?,?,?)
	RETURNING id
	`

	var id int

	err := r.db.QueryRow(query, data.SiteId, data.Latency, data.BytesLength, data.StatusCode, data.IsUp).Scan(&id)
	if err != nil {
		return -1, err
	}
	return id, err
}
