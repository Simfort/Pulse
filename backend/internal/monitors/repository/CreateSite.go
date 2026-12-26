package repository

import "pulse/internal/monitors"

func (r *SQLiteRepository) CreateSite(data monitors.Site) (int, error) {
	query := `
	INSERT INTO sites (title,url)
	VALUES (?,?)
	RETURNING id
	`

	var id int

	err := r.db.QueryRow(query, data.Title, data.Url).Scan(&id)

	if err != nil {
		return -1, err
	}

	return id, nil
}
