// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
//go:build !windows

package wslbridge

import "context"

func list(ctx context.Context) ([]DistroInfo, error) {
	return nil, ErrUnsupported
}
