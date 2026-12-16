package repository

import (
	"database/sql"
	"errors"
)

var ErrDeletedSite = errors.New("not found site")

func (r *SQLiteRepository) DeleteSite(id int) (int, error) {
	query := `
	DELETE FROM sites
	WHERE id = ?
	RETURNING id
	`
	var siteId int
	err := r.db.QueryRow(query, id).Scan(&siteId)

	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return -1, ErrDeletedSite
		}
		return -1, err
	}

	return siteId, nil
}
