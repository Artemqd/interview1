export const config = {

    runner: 'local',

    specs: ['./test/**/*.e2e.js'],

    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome'
    }],

    logLevel: 'info',

    framework: 'mocha',

    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
}