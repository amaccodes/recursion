// Recursion FUN FACT:

// Where you can use a recursive approacch you can use an iterative appraoch too.

// It then comes down to time and space complexity:

// - Space: How much memory is this taking?

// - Time: How long is this going to take?





// Create a function that sums all consecutive numbers leading to and including some number 'n'

// call the function sumTo()

// using recursion 

function sumTo(n) {
    let sum = 0
    if (n == 1) {
        return n
    } else {
        return n + sumTo(n - 1)
    }
} // has n operations 

// Using a for loop 

function sum_To(n) {
    let sum = 0
    for (let i = 1; i <= n; i++) {
        sum += i
    }
    return sum
} // has n operations 

// Using arithmetic
function sum_To_(n) {
    return n * (n + 1) / 2 // has three operations
}


console.log('Recursion:', sumTo(100))

console.log('For loop:', sum_To(100))

console.log('Arithmetic:', sum_To_(100))

// !! In terms of time complexity the arithmetic implimentation is better only
// !! three steps as oppose to the other functions' n recursive/iterative steps 






//_____________________________________________________________________________________________________________________________________________________________






// Create a function that calculates the FACTORIAL of a number n

function factorialOf(n) {
    if (n === 1) return n
    else if (n === 0) return 1
    else return n * factorialOf(n - 1)
}

console.log(factorialOf(0))


// Create a function that outputs the nth fibonacci number

function fibb(n) {
    if (n === 1) return n
    else if (n === 0) return n
    else return fibb(n - 1) + fibb(n - 2)
}

// this seems very long in terms of time complexity 


function fib(n) {
    let a = 1
    let b = 1
    for (i = 3; i <= n; i++) {
        [a, b] = [b, a + b]
    }
    return b
}

console.log(fib(77))
console.log(fibb(10))


// !! Regarding both space and time complexity the loop is way more efficient in this use case





//_____________________________________________________________________________________________________________________________________________________________






// Create a function that prints the items of the list 

let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};



function printListt(list) {
    while (list) {
        console.log(list.value)
        list = list.next
    }
}


function printList(list) {
    console.log(list.value)
    if (list.next) printList(list.next)
}

printList(list)
printListt(list)



// !! for this use case the loop is more efficient simply because it takes up less space in the memory compared to the recursive function 



// Output a single linked list in the reverse order

function reversedList(list) {
    let arr = []
    while (list) {
        arr.push(list.value)
        list = list.next 
    }

    for (i = arr.length - 1; i >= 0; i--) {
        console.log(arr[i])
    }
}

console.log('')
console.log('')

reversedList(list)



function printReverseList(list) {
    if (list.next) {
        printReverseList(list.next)
    }

    console.log(list.value)
}

console.log('')
console.log('')

printReverseList(list)









// Create a function that sums all consecutive numbers leading to and including some number 'n'

// call the function sumTo()

function sumT0(n) {
    let number = 0
    for (i = 1; i <= n; i++) {
        number += i
    }

    console.log(number)
} 

console.log('')
console.log('Create a function that sums all consecutive numbers leading to and including some number \'n\'')


sumT0(3)


// lets use recursion 

function summto(n) {
    if (n === 1) return 1
    return n + summto(n - 1)
}

console.log('')

console.log(summto(5))

console.log('')




// Create function that calculates n!

function factorial(n) {
    let number = 1
    for (i = n; i >= 1; i--) {
        number *= i
    }
    console.log(number)
} // O(n) time complexity but better space complexity because it doesn't take up memory

factorial(3)

function faktorial(n) {
    if (n === 1) return 1
    return n * faktorial(n - 1)
} // O(n) time complexity but takes up memory 
console.log('')
console.log(faktorial(3))



console.log('')









// Create function that outputs the nth fibonacci number

function fibo(n) {
    if (n === 1) return 1
    if (n === 2) return 1
    return fibo(n - 1) + fib(n - 2)
} // not an efficient use of memory each recursive step has two child recursive steps O(n^2) not good 

console.log(fibo(77))



console.log('')



function fibonach(n) {
    a = 1
    b = 1
    for (i = 3; i <= n; i++) {
        [a, b] = [b, a + b]
    }
    console.log(b)
}

fibonach(5)







// Create a function that prints the items of the list 

let linkedlist = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};

function printt(list) {
    console.log(list.value)
    if (!list.next) return
    printt(list.next)

}
console.log('')


printt(linkedlist)

function Print(list) {
    while (list) {
        console.log(list.value)
        list = list.next
    }
}

console.log('')

Print(linkedlist)

