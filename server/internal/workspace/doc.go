// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Package workspace owns repositories, branches, and worktrees on a host.
//
// It is a sibling of the session package: both read and write hostdata, but
// workspace never imports session and session never imports workspace. The
// host composes them and injects workspace's ResolveForSession as the session
// runtime's narrow WorktreeResolver.
package workspace
