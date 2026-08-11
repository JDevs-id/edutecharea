import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\FeatureController::index
 * @see app/Http/Controllers/Admin/FeatureController.php:14
 * @route '/admin/features'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/features',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FeatureController::index
 * @see app/Http/Controllers/Admin/FeatureController.php:14
 * @route '/admin/features'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FeatureController::index
 * @see app/Http/Controllers/Admin/FeatureController.php:14
 * @route '/admin/features'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FeatureController::index
 * @see app/Http/Controllers/Admin/FeatureController.php:14
 * @route '/admin/features'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FeatureController::index
 * @see app/Http/Controllers/Admin/FeatureController.php:14
 * @route '/admin/features'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FeatureController::index
 * @see app/Http/Controllers/Admin/FeatureController.php:14
 * @route '/admin/features'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FeatureController::index
 * @see app/Http/Controllers/Admin/FeatureController.php:14
 * @route '/admin/features'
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
* @see \App\Http\Controllers\Admin\FeatureController::create
 * @see app/Http/Controllers/Admin/FeatureController.php:21
 * @route '/admin/features/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/features/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FeatureController::create
 * @see app/Http/Controllers/Admin/FeatureController.php:21
 * @route '/admin/features/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FeatureController::create
 * @see app/Http/Controllers/Admin/FeatureController.php:21
 * @route '/admin/features/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FeatureController::create
 * @see app/Http/Controllers/Admin/FeatureController.php:21
 * @route '/admin/features/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FeatureController::create
 * @see app/Http/Controllers/Admin/FeatureController.php:21
 * @route '/admin/features/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FeatureController::create
 * @see app/Http/Controllers/Admin/FeatureController.php:21
 * @route '/admin/features/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FeatureController::create
 * @see app/Http/Controllers/Admin/FeatureController.php:21
 * @route '/admin/features/create'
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
* @see \App\Http\Controllers\Admin\FeatureController::store
 * @see app/Http/Controllers/Admin/FeatureController.php:28
 * @route '/admin/features'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/features',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\FeatureController::store
 * @see app/Http/Controllers/Admin/FeatureController.php:28
 * @route '/admin/features'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FeatureController::store
 * @see app/Http/Controllers/Admin/FeatureController.php:28
 * @route '/admin/features'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\FeatureController::store
 * @see app/Http/Controllers/Admin/FeatureController.php:28
 * @route '/admin/features'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FeatureController::store
 * @see app/Http/Controllers/Admin/FeatureController.php:28
 * @route '/admin/features'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\FeatureController::edit
 * @see app/Http/Controllers/Admin/FeatureController.php:40
 * @route '/admin/features/{feature}/edit'
 */
export const edit = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/features/{feature}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FeatureController::edit
 * @see app/Http/Controllers/Admin/FeatureController.php:40
 * @route '/admin/features/{feature}/edit'
 */
edit.url = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { feature: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { feature: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    feature: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        feature: typeof args.feature === 'object'
                ? args.feature.id
                : args.feature,
                }

    return edit.definition.url
            .replace('{feature}', parsedArgs.feature.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FeatureController::edit
 * @see app/Http/Controllers/Admin/FeatureController.php:40
 * @route '/admin/features/{feature}/edit'
 */
edit.get = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FeatureController::edit
 * @see app/Http/Controllers/Admin/FeatureController.php:40
 * @route '/admin/features/{feature}/edit'
 */
edit.head = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FeatureController::edit
 * @see app/Http/Controllers/Admin/FeatureController.php:40
 * @route '/admin/features/{feature}/edit'
 */
    const editForm = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FeatureController::edit
 * @see app/Http/Controllers/Admin/FeatureController.php:40
 * @route '/admin/features/{feature}/edit'
 */
        editForm.get = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FeatureController::edit
 * @see app/Http/Controllers/Admin/FeatureController.php:40
 * @route '/admin/features/{feature}/edit'
 */
        editForm.head = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\FeatureController::update
 * @see app/Http/Controllers/Admin/FeatureController.php:47
 * @route '/admin/features/{feature}'
 */
export const update = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/admin/features/{feature}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Admin\FeatureController::update
 * @see app/Http/Controllers/Admin/FeatureController.php:47
 * @route '/admin/features/{feature}'
 */
update.url = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { feature: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { feature: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    feature: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        feature: typeof args.feature === 'object'
                ? args.feature.id
                : args.feature,
                }

    return update.definition.url
            .replace('{feature}', parsedArgs.feature.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FeatureController::update
 * @see app/Http/Controllers/Admin/FeatureController.php:47
 * @route '/admin/features/{feature}'
 */
update.put = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Admin\FeatureController::update
 * @see app/Http/Controllers/Admin/FeatureController.php:47
 * @route '/admin/features/{feature}'
 */
update.patch = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\FeatureController::update
 * @see app/Http/Controllers/Admin/FeatureController.php:47
 * @route '/admin/features/{feature}'
 */
    const updateForm = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FeatureController::update
 * @see app/Http/Controllers/Admin/FeatureController.php:47
 * @route '/admin/features/{feature}'
 */
        updateForm.put = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Admin\FeatureController::update
 * @see app/Http/Controllers/Admin/FeatureController.php:47
 * @route '/admin/features/{feature}'
 */
        updateForm.patch = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\FeatureController::destroy
 * @see app/Http/Controllers/Admin/FeatureController.php:59
 * @route '/admin/features/{feature}'
 */
export const destroy = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/features/{feature}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\FeatureController::destroy
 * @see app/Http/Controllers/Admin/FeatureController.php:59
 * @route '/admin/features/{feature}'
 */
destroy.url = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { feature: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { feature: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    feature: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        feature: typeof args.feature === 'object'
                ? args.feature.id
                : args.feature,
                }

    return destroy.definition.url
            .replace('{feature}', parsedArgs.feature.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FeatureController::destroy
 * @see app/Http/Controllers/Admin/FeatureController.php:59
 * @route '/admin/features/{feature}'
 */
destroy.delete = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\FeatureController::destroy
 * @see app/Http/Controllers/Admin/FeatureController.php:59
 * @route '/admin/features/{feature}'
 */
    const destroyForm = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FeatureController::destroy
 * @see app/Http/Controllers/Admin/FeatureController.php:59
 * @route '/admin/features/{feature}'
 */
        destroyForm.delete = (args: { feature: number | { id: number } } | [feature: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const features = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default features