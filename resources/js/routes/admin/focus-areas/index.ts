import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\FocusAreaController::index
 * @see app/Http/Controllers/Admin/FocusAreaController.php:14
 * @route '/admin/focus-areas'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/focus-areas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::index
 * @see app/Http/Controllers/Admin/FocusAreaController.php:14
 * @route '/admin/focus-areas'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::index
 * @see app/Http/Controllers/Admin/FocusAreaController.php:14
 * @route '/admin/focus-areas'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FocusAreaController::index
 * @see app/Http/Controllers/Admin/FocusAreaController.php:14
 * @route '/admin/focus-areas'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FocusAreaController::index
 * @see app/Http/Controllers/Admin/FocusAreaController.php:14
 * @route '/admin/focus-areas'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::index
 * @see app/Http/Controllers/Admin/FocusAreaController.php:14
 * @route '/admin/focus-areas'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::index
 * @see app/Http/Controllers/Admin/FocusAreaController.php:14
 * @route '/admin/focus-areas'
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
* @see \App\Http\Controllers\Admin\FocusAreaController::create
 * @see app/Http/Controllers/Admin/FocusAreaController.php:21
 * @route '/admin/focus-areas/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/focus-areas/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::create
 * @see app/Http/Controllers/Admin/FocusAreaController.php:21
 * @route '/admin/focus-areas/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::create
 * @see app/Http/Controllers/Admin/FocusAreaController.php:21
 * @route '/admin/focus-areas/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FocusAreaController::create
 * @see app/Http/Controllers/Admin/FocusAreaController.php:21
 * @route '/admin/focus-areas/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FocusAreaController::create
 * @see app/Http/Controllers/Admin/FocusAreaController.php:21
 * @route '/admin/focus-areas/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::create
 * @see app/Http/Controllers/Admin/FocusAreaController.php:21
 * @route '/admin/focus-areas/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::create
 * @see app/Http/Controllers/Admin/FocusAreaController.php:21
 * @route '/admin/focus-areas/create'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\Admin\FocusAreaController::store
 * @see app/Http/Controllers/Admin/FocusAreaController.php:28
 * @route '/admin/focus-areas'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/focus-areas',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::store
 * @see app/Http/Controllers/Admin/FocusAreaController.php:28
 * @route '/admin/focus-areas'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::store
 * @see app/Http/Controllers/Admin/FocusAreaController.php:28
 * @route '/admin/focus-areas'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\FocusAreaController::store
 * @see app/Http/Controllers/Admin/FocusAreaController.php:28
 * @route '/admin/focus-areas'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::store
 * @see app/Http/Controllers/Admin/FocusAreaController.php:28
 * @route '/admin/focus-areas'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\FocusAreaController::edit
 * @see app/Http/Controllers/Admin/FocusAreaController.php:38
 * @route '/admin/focus-areas/{focus_area}/edit'
 */
export const edit = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/focus-areas/{focus_area}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::edit
 * @see app/Http/Controllers/Admin/FocusAreaController.php:38
 * @route '/admin/focus-areas/{focus_area}/edit'
 */
edit.url = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { focus_area: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { focus_area: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    focus_area: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        focus_area: typeof args.focus_area === 'object'
                ? args.focus_area.id
                : args.focus_area,
                }

    return edit.definition.url
            .replace('{focus_area}', parsedArgs.focus_area.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::edit
 * @see app/Http/Controllers/Admin/FocusAreaController.php:38
 * @route '/admin/focus-areas/{focus_area}/edit'
 */
edit.get = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FocusAreaController::edit
 * @see app/Http/Controllers/Admin/FocusAreaController.php:38
 * @route '/admin/focus-areas/{focus_area}/edit'
 */
edit.head = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FocusAreaController::edit
 * @see app/Http/Controllers/Admin/FocusAreaController.php:38
 * @route '/admin/focus-areas/{focus_area}/edit'
 */
    const editForm = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::edit
 * @see app/Http/Controllers/Admin/FocusAreaController.php:38
 * @route '/admin/focus-areas/{focus_area}/edit'
 */
        editForm.get = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::edit
 * @see app/Http/Controllers/Admin/FocusAreaController.php:38
 * @route '/admin/focus-areas/{focus_area}/edit'
 */
        editForm.head = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\Admin\FocusAreaController::update
 * @see app/Http/Controllers/Admin/FocusAreaController.php:45
 * @route '/admin/focus-areas/{focus_area}'
 */
export const update = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/admin/focus-areas/{focus_area}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::update
 * @see app/Http/Controllers/Admin/FocusAreaController.php:45
 * @route '/admin/focus-areas/{focus_area}'
 */
update.url = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { focus_area: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { focus_area: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    focus_area: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        focus_area: typeof args.focus_area === 'object'
                ? args.focus_area.id
                : args.focus_area,
                }

    return update.definition.url
            .replace('{focus_area}', parsedArgs.focus_area.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::update
 * @see app/Http/Controllers/Admin/FocusAreaController.php:45
 * @route '/admin/focus-areas/{focus_area}'
 */
update.put = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Admin\FocusAreaController::update
 * @see app/Http/Controllers/Admin/FocusAreaController.php:45
 * @route '/admin/focus-areas/{focus_area}'
 */
update.patch = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\FocusAreaController::update
 * @see app/Http/Controllers/Admin/FocusAreaController.php:45
 * @route '/admin/focus-areas/{focus_area}'
 */
    const updateForm = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::update
 * @see app/Http/Controllers/Admin/FocusAreaController.php:45
 * @route '/admin/focus-areas/{focus_area}'
 */
        updateForm.put = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::update
 * @see app/Http/Controllers/Admin/FocusAreaController.php:45
 * @route '/admin/focus-areas/{focus_area}'
 */
        updateForm.patch = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Admin\FocusAreaController::destroy
 * @see app/Http/Controllers/Admin/FocusAreaController.php:55
 * @route '/admin/focus-areas/{focus_area}'
 */
export const destroy = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/focus-areas/{focus_area}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::destroy
 * @see app/Http/Controllers/Admin/FocusAreaController.php:55
 * @route '/admin/focus-areas/{focus_area}'
 */
destroy.url = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { focus_area: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { focus_area: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    focus_area: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        focus_area: typeof args.focus_area === 'object'
                ? args.focus_area.id
                : args.focus_area,
                }

    return destroy.definition.url
            .replace('{focus_area}', parsedArgs.focus_area.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FocusAreaController::destroy
 * @see app/Http/Controllers/Admin/FocusAreaController.php:55
 * @route '/admin/focus-areas/{focus_area}'
 */
destroy.delete = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\FocusAreaController::destroy
 * @see app/Http/Controllers/Admin/FocusAreaController.php:55
 * @route '/admin/focus-areas/{focus_area}'
 */
    const destroyForm = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FocusAreaController::destroy
 * @see app/Http/Controllers/Admin/FocusAreaController.php:55
 * @route '/admin/focus-areas/{focus_area}'
 */
        destroyForm.delete = (args: { focus_area: number | { id: number } } | [focus_area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const focusAreas = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default focusAreas