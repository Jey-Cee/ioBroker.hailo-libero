const path = require('path');
const { tests } = require('@iobroker/testing');

// Run integration tests - See https://github.com/ioBroker/testing for a detailed explanation and further options
tests.integration(path.join(__dirname, '..'), {
	// @iobroker/testing 5.x relies on the install script of JS-Controller to run `setup first`.
	// JS-Controller 8 (the "dev" default on Node.js >= 22) no longer has that script, so the
	// test setup fails with ENOENT for iobroker.json. Pin the last 7.x release until the
	// adapter moves to @iobroker/testing 6 (requires Node.js >= 22.19).
	controllerVersion: '7.2.5',
});
