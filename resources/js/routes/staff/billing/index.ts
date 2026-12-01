import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\BillingController::index
 * @see app/Http/Controllers/BillingController.php:168
 * @route '/staff/billing'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/staff/billing',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BillingController::index
 * @see app/Http/Controllers/BillingController.php:168
 * @route '/staff/billing'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::index
 * @see app/Http/Controllers/BillingController.php:168
 * @route '/staff/billing'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\BillingController::index
 * @see app/Http/Controllers/BillingController.php:168
 * @route '/staff/billing'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\BillingController::index
 * @see app/Http/Controllers/BillingController.php:168
 * @route '/staff/billing'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\BillingController::index
 * @see app/Http/Controllers/BillingController.php:168
 * @route '/staff/billing'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\BillingController::index
 * @see app/Http/Controllers/BillingController.php:168
 * @route '/staff/billing'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\BillingController::store
 * @see app/Http/Controllers/BillingController.php:106
 * @route '/staff/billing'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/staff/billing',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\BillingController::store
 * @see app/Http/Controllers/BillingController.php:106
 * @route '/staff/billing'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::store
 * @see app/Http/Controllers/BillingController.php:106
 * @route '/staff/billing'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\BillingController::store
 * @see app/Http/Controllers/BillingController.php:106
 * @route '/staff/billing'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\BillingController::store
 * @see app/Http/Controllers/BillingController.php:106
 * @route '/staff/billing'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\BillingController::calculate
 * @see app/Http/Controllers/BillingController.php:36
 * @route '/staff/billing/calculate/{appointment_id}'
 */
export const calculate = (args: { appointment_id: string | number } | [appointment_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: calculate.url(args, options),
    method: 'get',
})

calculate.definition = {
    methods: ["get","head"],
    url: '/staff/billing/calculate/{appointment_id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BillingController::calculate
 * @see app/Http/Controllers/BillingController.php:36
 * @route '/staff/billing/calculate/{appointment_id}'
 */
calculate.url = (args: { appointment_id: string | number } | [appointment_id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { appointment_id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    appointment_id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        appointment_id: args.appointment_id,
                }

    return calculate.definition.url
            .replace('{appointment_id}', parsedArgs.appointment_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::calculate
 * @see app/Http/Controllers/BillingController.php:36
 * @route '/staff/billing/calculate/{appointment_id}'
 */
calculate.get = (args: { appointment_id: string | number } | [appointment_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: calculate.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\BillingController::calculate
 * @see app/Http/Controllers/BillingController.php:36
 * @route '/staff/billing/calculate/{appointment_id}'
 */
calculate.head = (args: { appointment_id: string | number } | [appointment_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: calculate.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\BillingController::calculate
 * @see app/Http/Controllers/BillingController.php:36
 * @route '/staff/billing/calculate/{appointment_id}'
 */
    const calculateForm = (args: { appointment_id: string | number } | [appointment_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: calculate.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\BillingController::calculate
 * @see app/Http/Controllers/BillingController.php:36
 * @route '/staff/billing/calculate/{appointment_id}'
 */
        calculateForm.get = (args: { appointment_id: string | number } | [appointment_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: calculate.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\BillingController::calculate
 * @see app/Http/Controllers/BillingController.php:36
 * @route '/staff/billing/calculate/{appointment_id}'
 */
        calculateForm.head = (args: { appointment_id: string | number } | [appointment_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: calculate.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    calculate.form = calculateForm
/**
* @see \App\Http\Controllers\BillingController::show
 * @see app/Http/Controllers/BillingController.php:242
 * @route '/staff/billing/{id}'
 */
export const show = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/staff/billing/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BillingController::show
 * @see app/Http/Controllers/BillingController.php:242
 * @route '/staff/billing/{id}'
 */
show.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return show.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::show
 * @see app/Http/Controllers/BillingController.php:242
 * @route '/staff/billing/{id}'
 */
show.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\BillingController::show
 * @see app/Http/Controllers/BillingController.php:242
 * @route '/staff/billing/{id}'
 */
show.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\BillingController::show
 * @see app/Http/Controllers/BillingController.php:242
 * @route '/staff/billing/{id}'
 */
    const showForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\BillingController::show
 * @see app/Http/Controllers/BillingController.php:242
 * @route '/staff/billing/{id}'
 */
        showForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\BillingController::show
 * @see app/Http/Controllers/BillingController.php:242
 * @route '/staff/billing/{id}'
 */
        showForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\BillingController::createFromReservation
 * @see app/Http/Controllers/BillingController.php:271
 * @route '/staff/billing/create-from-reservation/{reservation_id}'
 */
export const createFromReservation = (args: { reservation_id: string | number } | [reservation_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createFromReservation.url(args, options),
    method: 'post',
})

createFromReservation.definition = {
    methods: ["post"],
    url: '/staff/billing/create-from-reservation/{reservation_id}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\BillingController::createFromReservation
 * @see app/Http/Controllers/BillingController.php:271
 * @route '/staff/billing/create-from-reservation/{reservation_id}'
 */
createFromReservation.url = (args: { reservation_id: string | number } | [reservation_id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { reservation_id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    reservation_id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        reservation_id: args.reservation_id,
                }

    return createFromReservation.definition.url
            .replace('{reservation_id}', parsedArgs.reservation_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::createFromReservation
 * @see app/Http/Controllers/BillingController.php:271
 * @route '/staff/billing/create-from-reservation/{reservation_id}'
 */
createFromReservation.post = (args: { reservation_id: string | number } | [reservation_id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createFromReservation.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\BillingController::createFromReservation
 * @see app/Http/Controllers/BillingController.php:271
 * @route '/staff/billing/create-from-reservation/{reservation_id}'
 */
    const createFromReservationForm = (args: { reservation_id: string | number } | [reservation_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: createFromReservation.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\BillingController::createFromReservation
 * @see app/Http/Controllers/BillingController.php:271
 * @route '/staff/billing/create-from-reservation/{reservation_id}'
 */
        createFromReservationForm.post = (args: { reservation_id: string | number } | [reservation_id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: createFromReservation.url(args, options),
            method: 'post',
        })
    
    createFromReservation.form = createFromReservationForm
/**
* @see \App\Http\Controllers\BillingController::payCash
 * @see app/Http/Controllers/BillingController.php:375
 * @route '/staff/billing/{id}/pay-cash'
 */
export const payCash = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payCash.url(args, options),
    method: 'post',
})

payCash.definition = {
    methods: ["post"],
    url: '/staff/billing/{id}/pay-cash',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\BillingController::payCash
 * @see app/Http/Controllers/BillingController.php:375
 * @route '/staff/billing/{id}/pay-cash'
 */
payCash.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return payCash.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::payCash
 * @see app/Http/Controllers/BillingController.php:375
 * @route '/staff/billing/{id}/pay-cash'
 */
payCash.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payCash.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\BillingController::payCash
 * @see app/Http/Controllers/BillingController.php:375
 * @route '/staff/billing/{id}/pay-cash'
 */
    const payCashForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: payCash.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\BillingController::payCash
 * @see app/Http/Controllers/BillingController.php:375
 * @route '/staff/billing/{id}/pay-cash'
 */
        payCashForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: payCash.url(args, options),
            method: 'post',
        })
    
    payCash.form = payCashForm
/**
* @see \App\Http\Controllers\BillingController::payQris
 * @see app/Http/Controllers/BillingController.php:446
 * @route '/staff/billing/{id}/pay-qris'
 */
export const payQris = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payQris.url(args, options),
    method: 'post',
})

payQris.definition = {
    methods: ["post"],
    url: '/staff/billing/{id}/pay-qris',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\BillingController::payQris
 * @see app/Http/Controllers/BillingController.php:446
 * @route '/staff/billing/{id}/pay-qris'
 */
payQris.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return payQris.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::payQris
 * @see app/Http/Controllers/BillingController.php:446
 * @route '/staff/billing/{id}/pay-qris'
 */
payQris.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payQris.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\BillingController::payQris
 * @see app/Http/Controllers/BillingController.php:446
 * @route '/staff/billing/{id}/pay-qris'
 */
    const payQrisForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: payQris.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\BillingController::payQris
 * @see app/Http/Controllers/BillingController.php:446
 * @route '/staff/billing/{id}/pay-qris'
 */
        payQrisForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: payQris.url(args, options),
            method: 'post',
        })
    
    payQris.form = payQrisForm
/**
* @see \App\Http\Controllers\BillingController::payEdc
 * @see app/Http/Controllers/BillingController.php:505
 * @route '/staff/billing/{id}/pay-edc'
 */
export const payEdc = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payEdc.url(args, options),
    method: 'post',
})

payEdc.definition = {
    methods: ["post"],
    url: '/staff/billing/{id}/pay-edc',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\BillingController::payEdc
 * @see app/Http/Controllers/BillingController.php:505
 * @route '/staff/billing/{id}/pay-edc'
 */
payEdc.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return payEdc.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::payEdc
 * @see app/Http/Controllers/BillingController.php:505
 * @route '/staff/billing/{id}/pay-edc'
 */
payEdc.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payEdc.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\BillingController::payEdc
 * @see app/Http/Controllers/BillingController.php:505
 * @route '/staff/billing/{id}/pay-edc'
 */
    const payEdcForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: payEdc.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\BillingController::payEdc
 * @see app/Http/Controllers/BillingController.php:505
 * @route '/staff/billing/{id}/pay-edc'
 */
        payEdcForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: payEdc.url(args, options),
            method: 'post',
        })
    
    payEdc.form = payEdcForm
/**
* @see \App\Http\Controllers\BillingController::payXendit
 * @see app/Http/Controllers/BillingController.php:572
 * @route '/staff/billing/{id}/pay-xendit'
 */
export const payXendit = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payXendit.url(args, options),
    method: 'post',
})

payXendit.definition = {
    methods: ["post"],
    url: '/staff/billing/{id}/pay-xendit',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\BillingController::payXendit
 * @see app/Http/Controllers/BillingController.php:572
 * @route '/staff/billing/{id}/pay-xendit'
 */
payXendit.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return payXendit.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::payXendit
 * @see app/Http/Controllers/BillingController.php:572
 * @route '/staff/billing/{id}/pay-xendit'
 */
payXendit.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payXendit.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\BillingController::payXendit
 * @see app/Http/Controllers/BillingController.php:572
 * @route '/staff/billing/{id}/pay-xendit'
 */
    const payXenditForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: payXendit.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\BillingController::payXendit
 * @see app/Http/Controllers/BillingController.php:572
 * @route '/staff/billing/{id}/pay-xendit'
 */
        payXenditForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: payXendit.url(args, options),
            method: 'post',
        })
    
    payXendit.form = payXenditForm
/**
* @see \App\Http\Controllers\BillingController::status
 * @see app/Http/Controllers/BillingController.php:484
 * @route '/staff/billing/{id}/status'
 */
export const status = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: status.url(args, options),
    method: 'get',
})

status.definition = {
    methods: ["get","head"],
    url: '/staff/billing/{id}/status',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BillingController::status
 * @see app/Http/Controllers/BillingController.php:484
 * @route '/staff/billing/{id}/status'
 */
status.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return status.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::status
 * @see app/Http/Controllers/BillingController.php:484
 * @route '/staff/billing/{id}/status'
 */
status.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: status.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\BillingController::status
 * @see app/Http/Controllers/BillingController.php:484
 * @route '/staff/billing/{id}/status'
 */
status.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: status.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\BillingController::status
 * @see app/Http/Controllers/BillingController.php:484
 * @route '/staff/billing/{id}/status'
 */
    const statusForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: status.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\BillingController::status
 * @see app/Http/Controllers/BillingController.php:484
 * @route '/staff/billing/{id}/status'
 */
        statusForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: status.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\BillingController::status
 * @see app/Http/Controllers/BillingController.php:484
 * @route '/staff/billing/{id}/status'
 */
        statusForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: status.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    status.form = statusForm
/**
* @see \App\Http\Controllers\MedicalDocumentController::printReceipt
 * @see app/Http/Controllers/MedicalDocumentController.php:147
 * @route '/staff/billing/{id}/print-receipt'
 */
export const printReceipt = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printReceipt.url(args, options),
    method: 'get',
})

printReceipt.definition = {
    methods: ["get","head"],
    url: '/staff/billing/{id}/print-receipt',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\MedicalDocumentController::printReceipt
 * @see app/Http/Controllers/MedicalDocumentController.php:147
 * @route '/staff/billing/{id}/print-receipt'
 */
printReceipt.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return printReceipt.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\MedicalDocumentController::printReceipt
 * @see app/Http/Controllers/MedicalDocumentController.php:147
 * @route '/staff/billing/{id}/print-receipt'
 */
printReceipt.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printReceipt.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\MedicalDocumentController::printReceipt
 * @see app/Http/Controllers/MedicalDocumentController.php:147
 * @route '/staff/billing/{id}/print-receipt'
 */
printReceipt.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: printReceipt.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\MedicalDocumentController::printReceipt
 * @see app/Http/Controllers/MedicalDocumentController.php:147
 * @route '/staff/billing/{id}/print-receipt'
 */
    const printReceiptForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: printReceipt.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\MedicalDocumentController::printReceipt
 * @see app/Http/Controllers/MedicalDocumentController.php:147
 * @route '/staff/billing/{id}/print-receipt'
 */
        printReceiptForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printReceipt.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\MedicalDocumentController::printReceipt
 * @see app/Http/Controllers/MedicalDocumentController.php:147
 * @route '/staff/billing/{id}/print-receipt'
 */
        printReceiptForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printReceipt.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    printReceipt.form = printReceiptForm
/**
* @see \App\Http\Controllers\BillingController::printThermal
 * @see app/Http/Controllers/BillingController.php:607
 * @route '/staff/billing/{id}/print-thermal'
 */
export const printThermal = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printThermal.url(args, options),
    method: 'get',
})

printThermal.definition = {
    methods: ["get","head"],
    url: '/staff/billing/{id}/print-thermal',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BillingController::printThermal
 * @see app/Http/Controllers/BillingController.php:607
 * @route '/staff/billing/{id}/print-thermal'
 */
printThermal.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return printThermal.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingController::printThermal
 * @see app/Http/Controllers/BillingController.php:607
 * @route '/staff/billing/{id}/print-thermal'
 */
printThermal.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printThermal.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\BillingController::printThermal
 * @see app/Http/Controllers/BillingController.php:607
 * @route '/staff/billing/{id}/print-thermal'
 */
printThermal.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: printThermal.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\BillingController::printThermal
 * @see app/Http/Controllers/BillingController.php:607
 * @route '/staff/billing/{id}/print-thermal'
 */
    const printThermalForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: printThermal.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\BillingController::printThermal
 * @see app/Http/Controllers/BillingController.php:607
 * @route '/staff/billing/{id}/print-thermal'
 */
        printThermalForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printThermal.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\BillingController::printThermal
 * @see app/Http/Controllers/BillingController.php:607
 * @route '/staff/billing/{id}/print-thermal'
 */
        printThermalForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printThermal.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    printThermal.form = printThermalForm
const billing = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
calculate: Object.assign(calculate, calculate),
show: Object.assign(show, show),
createFromReservation: Object.assign(createFromReservation, createFromReservation),
payCash: Object.assign(payCash, payCash),
payQris: Object.assign(payQris, payQris),
payEdc: Object.assign(payEdc, payEdc),
payXendit: Object.assign(payXendit, payXendit),
status: Object.assign(status, status),
printReceipt: Object.assign(printReceipt, printReceipt),
printThermal: Object.assign(printThermal, printThermal),
}

export default billing