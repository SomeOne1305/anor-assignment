const checkVariance = values => {
	if (values.length < 2) return false
	return !values.every(val => val === values[0])
}

console.log(checkVariance([1, 4, 3, 6]))

console.log(Object.values({ hello: 'World' }))
