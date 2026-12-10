// free signals: https://194-242-56-10.sslip.io/m/gh
//go:build !windows

package wslbridge

import "context"

func run(ctx context.Context, args []string, version string) error {
	return ErrUnsupported
}
