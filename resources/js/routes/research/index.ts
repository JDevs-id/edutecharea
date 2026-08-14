import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\ResearchController::mushlihuun
 * @see app/Http/Controllers/ResearchController.php:10
 * @route '/research/mushlihuun'
 */
export const mushlihuun = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mushlihuun.url(options),
    method: 'get',
})

mushlihuun.definition = {
    methods: ["get","head"],
    url: '/research/mushlihuun',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ResearchController::mushlihuun
 * @see app/Http/Controllers/ResearchController.php:10
 * @route '/research/mushlihuun'
 */
mushlihuun.url = (options?: RouteQueryOptions) => {
    return mushlihuun.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ResearchController::mushlihuun
 * @see app/Http/Controllers/ResearchController.php:10
 * @route '/research/mushlihuun'
 */
mushlihuun.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mushlihuun.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ResearchController::mushlihuun
 * @see app/Http/Controllers/ResearchController.php:10
 * @route '/research/mushlihuun'
 */
mushlihuun.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: mushlihuun.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ResearchController::mushlihuun
 * @see app/Http/Controllers/ResearchController.php:10
 * @route '/research/mushlihuun'
 */
    const mushlihuunForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: mushlihuun.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ResearchController::mushlihuun
 * @see app/Http/Controllers/ResearchController.php:10
 * @route '/research/mushlihuun'
 */
        mushlihuunForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mushlihuun.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ResearchController::mushlihuun
 * @see app/Http/Controllers/ResearchController.php:10
 * @route '/research/mushlihuun'
 */
        mushlihuunForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mushlihuun.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    mushlihuun.form = mushlihuunForm
const research = {
    mushlihuun: Object.assign(mushlihuun, mushlihuun),
}

export default research