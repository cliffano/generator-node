# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Unreleased

### Added
- Initial version
- Add pkjutil as dev dependency for Suntory deps-override target

### Changed
- Split Upgrade Deps workflow into bob updep, make deps, and bob build steps, so that the build uses the upgraded Bob instead of failing on files removed by the upgrade
- Install dependencies via npm ci in Makefile deps target and workflows, instead of npm install
- Run Bob 5.4.0 as a pinned devDependency via npm exec, instead of a global installation
- Fix Makefile PATH to include node_modules/.bin

### Fixed
- Skip GitHub Pages publishing in generated CI workflows on pull_request events, since secrets aren't available to fork PRs
