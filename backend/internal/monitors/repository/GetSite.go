package repository

import (
	"database/sql"
	"errors"
	"pulse/internal/monitors"
)

var ErrSiteNotFound = errors.New("site not found")

func (r *SQLiteRepository) GetSite(id int) (monitors.Site, error) {
	query := `
		SELECT id, title, url, created_at
		FROM sites
		WHERE id = ?
	`

	site := monitors.Site{}

	row := r.db.QueryRow(query, id)

	err := row.Scan(
		&site.Id,
		&site.Title,
		&site.Url,
		&site.CreatedAt,
	)

	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return site, ErrSiteNotFound
		}

		return site, err
	}

	return site, nil
}
