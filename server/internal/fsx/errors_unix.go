// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
//go:build !windows

package fsx

import (
	"errors"
	"syscall"
)

func isDirNotEmpty(err error) bool { return errors.Is(err, syscall.ENOTEMPTY) }
