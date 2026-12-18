import { flattenArray } from './flat.js'

flattenArray([1, [2, [3, 4], 5], 6], 2) // [1, 2, 3, 4, 5, 6]

// const res = await Promise.all([1,2,3])

async function mypromiseall(promises) {
  if (typeof promises[Symbol.iterator] !== 'function') {
    return Promise.reject(new Error('type error'))
  }

  return new Promise((resolve, reject) => {
    const result = [] // 所有结果
    let resolvecount = 0 // 成功的promise
    const promisearr = Array.from(promises)
    const total = promisearr.length
    if (total === 0) {
      return resolve(result)
    }
    promisearr.forEach((promise, index) => {
      Promise.resolve(promise).then((value) => {
        result[index] = value
        resolvecount++

        if (resolvecount === total) {
          resolve(result)
        }
      }).catch((err) => {
        reject(err + 'error111111')
      })
    })
  })
}

async function call() {
  try {
    const res = await mypromiseall([Promise.resolve(1),2,3])
    console.log(res)
  } catch(err) {
    console.log(222, err)
  }
}

call()
