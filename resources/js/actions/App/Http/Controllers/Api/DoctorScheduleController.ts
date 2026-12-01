import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::index
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:17
 * @route '/api/doctor-schedules'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/api/doctor-schedules',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::index
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:17
 * @route '/api/doctor-schedules'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::index
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:17
 * @route '/api/doctor-schedules'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::index
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:17
 * @route '/api/doctor-schedules'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::index
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:17
 * @route '/api/doctor-schedules'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::index
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:17
 * @route '/api/doctor-schedules'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::index
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:17
 * @route '/api/doctor-schedules'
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
* @see \App\Http\Controllers\Api\DoctorScheduleController::show
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:77
 * @route '/api/doctor-schedules/{id}'
 */
export const show = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/api/doctor-schedules/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::show
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:77
 * @route '/api/doctor-schedules/{id}'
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
* @see \App\Http\Controllers\Api\DoctorScheduleController::show
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:77
 * @route '/api/doctor-schedules/{id}'
 */
show.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::show
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:77
 * @route '/api/doctor-schedules/{id}'
 */
show.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::show
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:77
 * @route '/api/doctor-schedules/{id}'
 */
    const showForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::show
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:77
 * @route '/api/doctor-schedules/{id}'
 */
        showForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::show
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:77
 * @route '/api/doctor-schedules/{id}'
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
* @see \App\Http\Controllers\Api\DoctorScheduleController::store
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:51
 * @route '/api/doctor-schedules'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/api/doctor-schedules',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::store
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:51
 * @route '/api/doctor-schedules'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::store
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:51
 * @route '/api/doctor-schedules'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::store
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:51
 * @route '/api/doctor-schedules'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::store
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:51
 * @route '/api/doctor-schedules'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
const update99ff068cd5ec51ae9f3e6401886f941e = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update99ff068cd5ec51ae9f3e6401886f941e.url(args, options),
    method: 'put',
})

update99ff068cd5ec51ae9f3e6401886f941e.definition = {
    methods: ["put"],
    url: '/api/doctor-schedules/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
update99ff068cd5ec51ae9f3e6401886f941e.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return update99ff068cd5ec51ae9f3e6401886f941e.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
update99ff068cd5ec51ae9f3e6401886f941e.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update99ff068cd5ec51ae9f3e6401886f941e.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
    const update99ff068cd5ec51ae9f3e6401886f941eForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update99ff068cd5ec51ae9f3e6401886f941e.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
        update99ff068cd5ec51ae9f3e6401886f941eForm.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update99ff068cd5ec51ae9f3e6401886f941e.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update99ff068cd5ec51ae9f3e6401886f941e.form = update99ff068cd5ec51ae9f3e6401886f941eForm
    /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
const update99ff068cd5ec51ae9f3e6401886f941e = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update99ff068cd5ec51ae9f3e6401886f941e.url(args, options),
    method: 'patch',
})

update99ff068cd5ec51ae9f3e6401886f941e.definition = {
    methods: ["patch"],
    url: '/api/doctor-schedules/{id}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
update99ff068cd5ec51ae9f3e6401886f941e.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return update99ff068cd5ec51ae9f3e6401886f941e.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
update99ff068cd5ec51ae9f3e6401886f941e.patch = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update99ff068cd5ec51ae9f3e6401886f941e.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
    const update99ff068cd5ec51ae9f3e6401886f941eForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update99ff068cd5ec51ae9f3e6401886f941e.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::update
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:98
 * @route '/api/doctor-schedules/{id}'
 */
        update99ff068cd5ec51ae9f3e6401886f941eForm.patch = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update99ff068cd5ec51ae9f3e6401886f941e.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update99ff068cd5ec51ae9f3e6401886f941e.form = update99ff068cd5ec51ae9f3e6401886f941eForm

/**
* Multiple routes resolve to \App\Http\Controllers\Api\DoctorScheduleController::update, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `update['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const update = {
    '/api/doctor-schedules/{id}': update99ff068cd5ec51ae9f3e6401886f941e,
    '/api/doctor-schedules/{id}': update99ff068cd5ec51ae9f3e6401886f941e,
}

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::destroy
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:133
 * @route '/api/doctor-schedules/{id}'
 */
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/api/doctor-schedules/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::destroy
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:133
 * @route '/api/doctor-schedules/{id}'
 */
destroy.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\DoctorScheduleController::destroy
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:133
 * @route '/api/doctor-schedules/{id}'
 */
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::destroy
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:133
 * @route '/api/doctor-schedules/{id}'
 */
    const destroyForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\DoctorScheduleController::destroy
 * @see app/Http/Controllers/Api/DoctorScheduleController.php:133
 * @route '/api/doctor-schedules/{id}'
 */
        destroyForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const DoctorScheduleController = { index, show, store, update, destroy }

export default DoctorScheduleController