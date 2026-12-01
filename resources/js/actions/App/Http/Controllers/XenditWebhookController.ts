import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/api/webhooks/xendit'
 */
const handle815cdcbf817edbff306d368763646588 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle815cdcbf817edbff306d368763646588.url(options),
    method: 'post',
})

handle815cdcbf817edbff306d368763646588.definition = {
    methods: ["post"],
    url: '/api/webhooks/xendit',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/api/webhooks/xendit'
 */
handle815cdcbf817edbff306d368763646588.url = (options?: RouteQueryOptions) => {
    return handle815cdcbf817edbff306d368763646588.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/api/webhooks/xendit'
 */
handle815cdcbf817edbff306d368763646588.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle815cdcbf817edbff306d368763646588.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/api/webhooks/xendit'
 */
    const handle815cdcbf817edbff306d368763646588Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: handle815cdcbf817edbff306d368763646588.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/api/webhooks/xendit'
 */
        handle815cdcbf817edbff306d368763646588Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: handle815cdcbf817edbff306d368763646588.url(options),
            method: 'post',
        })
    
    handle815cdcbf817edbff306d368763646588.form = handle815cdcbf817edbff306d368763646588Form
    /**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/webhooks/xendit'
 */
const handle177a788a73ff7b2e2385ef84ffadb549 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle177a788a73ff7b2e2385ef84ffadb549.url(options),
    method: 'post',
})

handle177a788a73ff7b2e2385ef84ffadb549.definition = {
    methods: ["post"],
    url: '/webhooks/xendit',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/webhooks/xendit'
 */
handle177a788a73ff7b2e2385ef84ffadb549.url = (options?: RouteQueryOptions) => {
    return handle177a788a73ff7b2e2385ef84ffadb549.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/webhooks/xendit'
 */
handle177a788a73ff7b2e2385ef84ffadb549.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle177a788a73ff7b2e2385ef84ffadb549.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/webhooks/xendit'
 */
    const handle177a788a73ff7b2e2385ef84ffadb549Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: handle177a788a73ff7b2e2385ef84ffadb549.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\XenditWebhookController::handle
 * @see app/Http/Controllers/XenditWebhookController.php:18
 * @route '/webhooks/xendit'
 */
        handle177a788a73ff7b2e2385ef84ffadb549Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: handle177a788a73ff7b2e2385ef84ffadb549.url(options),
            method: 'post',
        })
    
    handle177a788a73ff7b2e2385ef84ffadb549.form = handle177a788a73ff7b2e2385ef84ffadb549Form

/**
* Multiple routes resolve to \App\Http\Controllers\XenditWebhookController::handle, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `handle['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const handle = {
    '/api/webhooks/xendit': handle815cdcbf817edbff306d368763646588,
    '/webhooks/xendit': handle177a788a73ff7b2e2385ef84ffadb549,
}

/**
* @see \App\Http\Controllers\XenditWebhookController::handleQrCallback
 * @see app/Http/Controllers/XenditWebhookController.php:139
 * @route '/api/webhooks/xendit/qr'
 */
export const handleQrCallback = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handleQrCallback.url(options),
    method: 'post',
})

handleQrCallback.definition = {
    methods: ["post"],
    url: '/api/webhooks/xendit/qr',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\XenditWebhookController::handleQrCallback
 * @see app/Http/Controllers/XenditWebhookController.php:139
 * @route '/api/webhooks/xendit/qr'
 */
handleQrCallback.url = (options?: RouteQueryOptions) => {
    return handleQrCallback.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\XenditWebhookController::handleQrCallback
 * @see app/Http/Controllers/XenditWebhookController.php:139
 * @route '/api/webhooks/xendit/qr'
 */
handleQrCallback.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handleQrCallback.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\XenditWebhookController::handleQrCallback
 * @see app/Http/Controllers/XenditWebhookController.php:139
 * @route '/api/webhooks/xendit/qr'
 */
    const handleQrCallbackForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: handleQrCallback.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\XenditWebhookController::handleQrCallback
 * @see app/Http/Controllers/XenditWebhookController.php:139
 * @route '/api/webhooks/xendit/qr'
 */
        handleQrCallbackForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: handleQrCallback.url(options),
            method: 'post',
        })
    
    handleQrCallback.form = handleQrCallbackForm
const XenditWebhookController = { handle, handleQrCallback }

export default XenditWebhookController