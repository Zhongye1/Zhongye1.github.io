---
uuid: 7262d7c0-dc54-11f1-af3c-7b4438dbe452
title: 2026-09-12-重学 JavaScript Vol.3 - 函数
mathjax: true
abbrlink: 47930
published: 2026-09-12 10:34:56
category: 前端
description: JavaScript 函数、作用域链、闭包、this 绑定规则、高阶函数与生成器
cover: 'https://pica.zhimg.com/80/v2-86e48ab9a79eb6d9833074d99268ce2a_1440w.webp'
tags:
  - 前端
  - JavaScript
---

## 函数

函数是 JavaScript 中的基本组件之一。JavaScript 中的函数类似于过程——一组执行任务或计算值的语句。但要成为函数，这个过程应该接受输入并返回与输入存在某些明显关系的输出。要使用一个函数，必须将其定义在希望调用它的作用域内。

### 定义函数

函数主要有两种定义方式：**函数声明**和**函数表达式**。两者写法相近，但提升行为、能否重新赋值不同。

#### 函数声明

函数定义（也称为函数声明或函数语句）由 `function` 关键字，并跟随以下部分组成：

- 函数名称。
- 函数参数列表，包围在括号中并由逗号分隔。
- 定义函数的 JavaScript 语句，用大括号括起来，`{ /* … */ }`。

```js
function square(number) {
  return number * number
}
```

函数 `square` 接收一个名为 `number` 的参数。这个函数只有一个语句，其表示该函数将函数的参数（即 `number`）自乘后返回。函数的 `return` 语句指定了函数的返回值：`number * number`。

#### 函数表达式

虽然上面的函数声明在语法上是一个语句，但函数也可以由函数表达式创建。这样的函数可以是匿名的；它不必有一个名称。例如，函数 `square` 也可这样来定义：

```js
const square = function (number) {
  return number * number
}

console.log(square(4)) // 16
```

`const` 函数表达式相比 `function` 函数声明有两个优势：

**一是没有整体提升**，`const` 存在暂时性死区，函数必须先定义后使用，代码的执行顺序更清晰、更符合直觉，避免了"调用写在前、定义在后"带来的隐式依赖和可读性问题；

**二是不可被重新赋值**，`const` 声明的函数不能被意外覆盖，而同名函数声明会被后写的声明静默覆盖，这是很多隐蔽 bug 的来源。此外，`const` 函数表达式把函数当作"值"来对待，与模块化开发、`import/export` 以及高阶函数的写法风格统一，代码意图更明确——变量名即函数名，不会让人误以为函数可以在任何地方被改动。

此外还有 **具名函数表达式** 作为函数声明和匿名函数表达式的"折中最优解"：既不会被提升、不能被覆盖，又给函数取了内部名字，让递归更安全、调试更清晰。

```js
const factorial = function fac(n) {
  return n < 2 ? 1 : n * fac(n - 1)
}

console.log(factorial(3)) // 6
```

当将函数作为参数传递给另一个函数时，函数表达式很方便。下面的例子演示了一个叫 `map` 的函数，该函数接收函数作为第一个参数，接收数组作为第二个参数：

```js
function map(f, a) {
  const result = new Array(a.length)
  for (let i = 0; i < a.length; i++) {
    result[i] = f(a[i])
  }
  return result
}

const cube = function (x) {
  return x * x * x
}

const numbers = [0, 1, 2, 5, 10]
console.log(map(cube, numbers)) // [0, 1, 8, 125, 1000]
```

在 JavaScript 中，可以根据条件来定义一个函数。比如下面的代码，当 `num` 等于 `0` 的时候才会定义 `myFunc`：

```js
let myFunc
if (num === 0) {
  myFunc = function (theObject) {
    theObject.make = 'Toyota'
  }
}
```

除了上述的定义函数方法外，也可以在运行时用 `Function` 构造函数从一个字符串创建一个函数，很像 `eval()` 函数。

当一个函数是一个对象的属性时，称之为**方法**。

### 函数参数

在 JavaScript 中，函数参数是**按值传递**的：调用函数时，实参的值会被复制一份交给形参。形参和外部变量是两个独立的变量，所以在函数内部给形参重新赋值，不会影响外面的变量。

对于基本类型（Undefined、Null、Number、String、Boolean、Symbol、BigInt），调用函数时会把实参的值复制一份交给形参。形参和实参是两个独立的变量，各自保存自己的值，修改形参不会影响外部变量。

```js
function change(x) {
  x = 100
  console.log('函数内 x =', x)
}

let a = 10
change(a)
console.log('外部 a =', a)

// 输出：
// 函数内 x = 100
// 外部 a = 10
```

这里调用 `change(a)` 时：先读取 `a` 的值 `10`，再把 `10` **复制一份**交给形参 `x`，此时 `a` 和 `x` 各自保存独立的 `10`；执行 `x = 100` 时只是让 `x` 指向新的 `100`，`a` 依然指向原来的 `10`，两者互不影响。

而对于对象类型（如 Object、Array、Function、Date、Map、Set 等），调用函数时复制的是变量保存的引用地址，形参和外部变量指向同一个对象。因此，通过形参修改对象内部的内容（如属性、元素），会直接影响外部变量所指向的那个对象。

```js
function changeMake(car) {
  car.make = 'Toyota'
}

const mycar = {
  make: 'Honda',
  model: 'Accord',
  year: 1998,
}

console.log(mycar.make) // Honda
changeMake(mycar)
console.log(mycar.make) // Toyota
```

这里调用 `changeMake(mycar)` 时，把 `mycar` 保存的引用地址复制一份给形参 `car`，两者指向同一个对象；执行 `car.make = 'Toyota'` 时，通过 `car` 找到该对象并**修改其内部属性 `make`**，由于 `mycar` 也指向这同一个对象，外部访问到的自然是修改后的值。

数组也是对象，修改元素同样是修改对象内容：

```js
function changeFirst(arr) {
  arr[0] = 30
}

const arr = [45]

console.log(arr[0]) // 45
changeFirst(arr)
console.log(arr[0]) // 30
```

#### 默认参数

函数参数的默认值是 `undefined`。在过去，用于设定默认参数的一般策略是在函数的主体中测试参数值是否为 `undefined`，如果是则赋予这个参数一个默认值：

```js
function multiply(a, b) {
  b = typeof b !== 'undefined' ? b : 1
  return a * b
}

console.log(multiply(5)) // 5
```

使用**默认参数**，在函数体的手动检查就不再必要：

```js
function multiply(a, b = 1) {
  return a * b
}

console.log(multiply(5)) // 5
```

#### 剩余参数

**剩余参数**语法允许将不确定数量的参数表示为数组。在下面的示例中，`multiply` 函数使用剩余参数收集从第二个参数开始到最后的参数，然后将它们与第一个参数相乘：

```js
function multiply(multiplier, ...theArgs) {
  return theArgs.map((x) => multiplier * x)
}

const arr = multiply(2, 1, 2, 3)
console.log(arr) // [2, 4, 6]
```

#### arguments

除了在形参列表中声明参数，函数内部还可以通过 `arguments` 对象访问本次调用的全部实参。

`arguments` 变量只是“类数组”，而不是数组。它与数组类似，有索引编号和 `length` 属性，但并不具备 `Array` 对象的所有数组操作方法。

在函数内可以按如下方式找出传入的参数：

```js
arguments[i]
```

其中 `i` 是参数的序号，从 `0` 开始。所以第一个传入函数的参数会是 `arguments[0]`。参数的数量由 `arguments.length` 表示。

使用 `arguments` 对象，可以处理比声明更多的参数来调用函数。这在事先不知道会需要将多少参数传递给函数时十分有用：

```js
function myConcat(separator) {
  let result = ''
  console.log('arguments.length = ' + arguments.length)
  for (let i = 1; i < arguments.length; i++) {
    result += arguments[i] + separator
  }
  return result
}

console.log(myConcat('、', '红', '橙', '蓝'))
// “arguments.length = 4”
// "红、橙、蓝、"
```

### 调用函数

定义的函数并不会自动执行它。定义了函数仅仅是赋予函数以名称并明确函数被调用时该做些什么。

调用函数才会以给定的参数真正执行这些动作：

```js
square(5)
```

上述语句使用参数 `5` 来调用函数。函数执行完它的语句会返回值 `25`。

函数一定要处于调用它们的作用域中，但是函数的声明可以被提升（出现在调用语句之后）。函数声明的范围是声明它的函数（或者，如果它是在顶层声明的，则为整个程序）之内。

函数的参数并不局限于字符串或数字。也可以将整个对象传递给函数。函数可以调用其本身，例如用递归计算阶乘：

```js
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1
  } else {
    return n * factorial(n - 1)
  }
}

console.log(factorial(1)) // 1
console.log(factorial(5)) // 120
```

函数本身就是对象，因此这些对象也有方法。`call()` 和 `apply()` 方法可用于动态调用函数、处理数量可变的实参，或指定运行时的 `this`。

### 函数提升

JavaScript 在执行代码之前，会先完整扫描当前作用域内的函数声明，并把整个函数体一起提升到作用域顶部：

```js
console.log(square(5)) // 这里直接输出了 25

function square(n) {
  return n * n
}
```

上面代码等价于：

```js
// 函数声明整体被提升到这里
function square(n) {
  return n * n
}

console.log(square(5)) // 25
```

尽管 `square()` 函数在声明之前被调用，但此代码的运行并没有任何错误。这是因为 JavaScript 解释器会将整个函数声明提升到当前作用域的顶部。

函数提升仅适用于**函数声明**，而不适用于**函数表达式**：

```js
console.log(square(5)) // ReferenceError: Cannot access 'square' before initialization
const square = function (n) {
  return n * n
}
```

这也正是现代 JS 推荐使用 const 函数表达式的原因，这个方法实现了函数的先定义、后使用，使代码的执行顺序更直观

### 函数作用域

在函数内部定义的变量只能在函数内部访问，这就是函数作用域。这意味着如果在一个函数内部定义了一个变量，那么这个变量在函数外部是不可见的。

换言之，定义在全局域中的函数可以访问所有定义在全局域中的变量。在另一个函数中定义的函数也可以访问在其父函数中定义的所有变量和父函数有权访问的任何其他变量：

```js
const num1 = 20
const num2 = 3
const name = 'Chamakh'

function multiply() {
  return num1 * num2
}

console.log(multiply()) // 60

function getScore() {
  const num1 = 2
  const num2 = 3

  function add() {
    return `${name} 的得分为 ${num1 + num2}`
  }

  return add()
}

console.log(getScore()) // "Chamakh 的得分为 5"
```

在这段代码中，函数里访问变量时，先在当前作用域找，没有就往外层找，一层层向外，找到第一个同名变量就停下。这条由内到外的查找路径就是**作用域链**。这里的作用域链由函数**定义的位置**决定，叫词法作用域（静态作用域）。

- 调用 `multiply()` 时会为它创建一个作用域，其函数体里只有 `return num1 * num2`，并没有声明 `num1`、`num2`，所以当前作用域是空的，于是向外找，在全局作用域找到 `num1 = 20`、`num2 = 3`，算出 60。这里可以看到它拿不到 `getScore` 里的 `num1 = 2` ，因为 `getScore` 是和它并列的兄弟函数，不是它的外层。`multiply` 的外层只有全局，查找只会向外，不会横向钻进另一个函数里。

- 调用 `getScore()` 时会创建它自己的作用域，里面有 `num1 = 2`、`num2 = 3` 和全局的同名变量重名，但是这里的 `add` 定义在 `getScore` 内部，所以 `add` 的查找顺序是：`add` 自己 → `getScore` → 全局。
  此时这里 `num1` 和 `num2` 变量：`add` 自己没有，往外层到 `getScore` 就找到了 2 和 3，查找到此停止。全局的 20 和 3 被挡在后面，这就是**遮蔽**机制：内层有同名变量时会遮蔽外层对应变量。
  对 `name` 变量：`add` 里没有，`getScore` 里也没有，继续向外到全局，找到了全局中的 `'Chamakh'`。

由于 `add` 写在 `getScore` 里面，它的外层就永远是 `getScore`，与在哪里被调用无关。即使把 `add` 返回出去、拿到别处调用，它查找 `num1` 时依然去 `getScore`，不会去看调用处的变量。

所以结果是 `"Chamakh 的得分为 5"`，而不是用全局的 20 算出的 23。

下面用 S0–S3 把每一层标出来（环境记录就是作用域在引擎里的具体形态），和上面的文字对照看：

```js
// ═══════════════════════════════════════════════════════════════
// 【S0：全局作用域】环境记录里的槽：num1, num2, name, multiply, getScore
// ═══════════════════════════════════════════════════════════════
const num1 = 20 // [S0 的槽] = 20
const num2 = 3 // [S0 的槽] = 3
const name = 'Chamakh' // [S0 的槽] = 'Chamakh'

// ┌─ multiply 定义在 S0 → 它的 [[Environment]] 焊死指向 S0
function multiply() {
  // 【S1：multiply 调用时新建的环境记录】本层 0 个自有变量
  return num1 * num2 // 查 S1：无 → 上溯 S0 → 命中 20 和 3 → 60
}
// └─ S1 出栈即散，外部拿不到里面任何东西

console.log(multiply()) // 60                                    ← [S0]

// ┌─ getScore 同样定义在 S0 → [[Environment]] 也指向 S0
function getScore() {
  // 【S2：getScore 调用时新建的环境记录】
  const num1 = 2 // [S2 新槽]
  const num2 = 3 // [S2 新槽]

  // ┌─ add 定义在 S2 里 → add.[[Environment]] 指向 S2
  function add() {
    // 【S3：add 调用时新建的环境记录】本层 0 个自有变量
    return `${name} 的得分为 ${num1 + num2}`
    //      ↑                  ↑        ↑
    //      │                  │        └─ S3 无 → S2 命中 3
    //      │                  └────────── S3 无 → S2 命中 2（被遮蔽，够不到 S0 的 20）
    //      └─────────────────────────── S3 无 → S2 也无 → 继续上溯 S0 命中 'Chamakh'
  }
  // └─ 完整链路：S3 → S2 → S0

  return add() // [S2] 立即调用：压入 S3，求值成字符串后立刻出栈
}
// └─ getScore 返回后 S2、S3 一起出栈；没把 add 交出去 → 环境记录可回收

console.log(getScore()) // "Chamakh 的得分为 5"                  ← [S0]
```

此外，每次调用都创建一个新作用域，调用结束就销毁。这里 `getScore` 只是立即调用 `add()` 并把字符串返回，没有把 `add` 交到外面，所以 `getScore` 返回后，它的作用域和 `add` 都可以回收。

但是如果改成 `return add` 的话，`add` 仍被外部引用，`getScore` 的作用域就必须保留下来供 `add` 查找，这就引出了下一步要讲的闭包机制。

### 闭包

> https://www.yuque.com/cuggz/feplus/ht8gg7#Kf1iP

**JavaScript 中的闭包（Closure）指的是：一个函数能够访问其外部函数作用域中的变量，即使外部函数已经执行结束，这种“函数 + 外部词法环境”的组合就叫闭包。**

也就是说在一个函数里面可以嵌套另外一个函数，嵌套（内部）函数对其容器（外部）函数是私有的，而闭包是可以拥有独立变量以及绑定了这些变量的环境的表达式。

既然嵌套函数是一个闭包，就意味着一个嵌套函数可以“继承”容器函数的参数和变量。换句话说，内部函数包含外部函数的作用域：

- 内部函数只可以在外部函数中访问。
- 内部函数形成了一个闭包：它可以访问外部函数的参数和变量，但是外部函数却不能使用它的参数和变量。

```js
function addSquares(a, b) {
  function square(x) {
    return x * x
  }
  return square(a) + square(b)
}

console.log(addSquares(2, 3)) // 13
```

由于内部函数形成了闭包，因此可以调用外部函数并为外部函数和内部函数指定参数：

```js
function outside(x) {
  function inside(y) {
    return x + y
  }
  return inside
}

const fnInside = outside(3)
console.log(fnInside(5)) // 8
console.log(outside(3)(5)) // 8
```

注意到上例中 `inside` 被返回时 `x` 是怎么被保留下来的。一个闭包必须保存它可见作用域中所有参数和变量。因为每一次调用传入的参数都可能不同，每一次对外部函数的调用实际上重新创建了一遍这个闭包。只有当返回的 `inside` 没有再被引用时，内存才会被释放。

#### 多层嵌套与命名冲突

函数可以被多层嵌套。函数 `A` 可以包含函数 `B`，后者可以再包含函数 `C`。这里的函数 `B` 和 `C` 都形成了闭包，所以 `B` 可以访问 `A`，`C` 可以访问 `B`。此外，因为 `C` 可以访问 `B`（而 `B` 可以访问 `A`），所以 `C` 也可以访问 `A`。因此，闭包可以包含多个作用域；它们递归地包含了所有包含它的函数作用域，这就是**作用域链**。

```js
function A(x) {
  function B(y) {
    function C(z) {
      console.log(x + y + z)
    }
    C(3)
  }
  B(2)
}
A(1) // 打印 6（即 1 + 2 + 3）
```

反过来却不是这样。`A` 不能访问 `C`，因为 `A` 不能访问 `B` 中的参数和变量，`C` 是 `B` 中的一个变量，所以 `C` 是 `B` 私有的。

当同一个闭包作用域下两个参数或者变量同名时，就会产生**命名冲突**。更近的作用域有更高的优先权，所以最近的优先级最高，最远的优先级最低。作用域链的第一个元素就是最里面的作用域，最后一个元素便是最外层的作用域：

```js
function outside() {
  const x = 5
  function inside(x) {
    return x * 2
  }
  return inside
}

console.log(outside()(10)) // 20（而不是 10）
```

命名冲突发生在语句 `return x * 2` 上，`inside` 的参数 `x` 和 `outside` 的变量 `x` 发生了冲突。这里的作用域链是 `{inside、outside、全局对象}`。因此 `inside` 的 `x` 优先于 `outside` 的 `x`。

#### 用闭包保存状态

闭包可以返回一个包含用于操作外部函数内部变量的方法的对象：

```js
const createPet = function (name) {
  let sex

  const pet = {
    setName(newName) {
      name = newName
    },

    setSex(newSex) {
      if (
        typeof newSex === 'string' &&
        (newSex.toLowerCase() === 'male' || newSex.toLowerCase() === 'female')
      ) {
        sex = newSex
      }
    },

    getName() {
      return name
    },

    getSex() {
      return sex
    },
  }

  return pet
}

const pet = createPet('Vivie')
console.log(pet.getName()) // Vivie

pet.setName('Oliver')
pet.setSex('male')
console.log(pet.getSex()) // male
console.log(pet.getName()) // Oliver
```

在上面的代码中，外部函数的 `name` 变量对内部函数来说是可访问的，而除了通过内部函数本身，没有其他任何方法可以取得内部的变量。内部函数的内部变量就像对外部参数和变量的保险柜。

使用闭包时需要注意命名冲突，如果一个闭包的函数定义了一个和外部的某个变量名称相同的变量，那么这个闭包将无法引用外部作用域中的这个变量。内部作用域的变量“覆盖”外部作用域，直至程序退出内部作用域。

#### 在循环中创建闭包

在引入 `let` 关键字之前，在循环中创建闭包会发生一个常见问题：

```js
function showHelp(help) {
  document.getElementById('help').textContent = help
}

function setupHelp() {
  var helpText = [
    { id: 'email', help: 'Your email address' },
    { id: 'name', help: 'Your full name' },
    { id: 'age', help: 'Your age (you must be over 16)' },
  ]

  for (var i = 0; i < helpText.length; i++) {
    var item = helpText[i]
    document.getElementById(item.id).onfocus = function () {
      showHelp(item.help)
    }
  }
}

setupHelp()
```

这段代码没有达到预期效果：无论聚焦在哪个字段上，显示的都是关于年龄的信息。原因是赋值给 `onfocus` 的函数创建了闭包，这些闭包由函数定义和从 `setupHelp` 函数作用域中捕获的环境组成。三个闭包在循环中创建，但每个都共享同一个词法环境，这个环境有一个不断改变值的变量 `item`。这是因为 `item` 变量用 `var` 声明，并由于声明提升，因此拥有函数作用域。而 `item.help` 的值是在 `onfocus` 回调执行时决定。因为循环在事件触发之前早已执行完毕，所以 `item` 变量对象（由三个闭包共享）已经指向了 `helpText` 的最后一项。

解决方案是使用更多的闭包，特别是函数工厂：

```js
function makeHelpCallback(help) {
  return function () {
    showHelp(help)
  }
}

// 循环中：
// document.getElementById(item.id).onfocus = makeHelpCallback(item.help)
```

`makeHelpCallback` 函数为每一个回调创建了一个**新的词法环境**，在每个新的词法环境中，`help` 指向 `helpText` 数组中对应的字符串。更简单的做法是直接用 `let` 或 `const` 声明循环变量。

### this 与绑定规则

`this` 的值取决于它出现的上下文：函数、类或全局。在函数内部，`this` 的值取决于函数如何被调用。可以把 `this` 看作是函数的一个隐藏参数，是语言在函数体被执行时创建的绑定。

#### 默认绑定

如果函数没有被任何对象访问就直接调用，`this` 在严格模式下是 `undefined`，在非严格模式下会被替换为全局对象（`globalThis`）：

```js
function getThis() {
  'use strict'
  return this
}

console.log(getThis()) // undefined
```

非严格模式下，`this` 替换规则会保证 `this` 总是一个对象：`undefined` 或 `null` 被替换为 `globalThis`，原始值被替换为对应的包装对象。

#### 隐式绑定

如果函数调用的形式是 `obj.f()`，那么 `this` 指向 `obj`。函数是同一个函数，但根据调用方式不同，`this` 的值会不同：

```js
function getThis() {
  return this
}

const obj1 = { name: 'obj1' }
const obj2 = { name: 'obj2' }

obj1.getThis = getThis
obj2.getThis = getThis

console.log(obj1.getThis().name) // "obj1"
console.log(obj2.getThis().name) // "obj2"
```

`this` 指向的是调用函数的对象，而不是拥有该函数作为自有属性的对象。通过原型链访问方法时，`this` 仍然是实际调用它的对象：

```js
const obj3 = {
  __proto__: obj1,
  name: 'obj3',
}

console.log(obj3.getThis().name) // "obj3"
```

#### 显式绑定（apply、call、bind）

显式绑定是指需要引用一个对象时进行强制绑定调用，显式绑定可以使用apply、call、bind方法来绑定this值，使其指向我们指定的对象。

call、apply 和 bind三个方法都可以改变函数 this 指向，但是 call 和 apply 是直接进行函数调用；bind 不会执行函数，而是返回一个新的函数，这个新的函数已经自动绑定了新的 this 指向，需要手动调用。

此外 call 和 apply 的区在 call 方法接受的是参数列表，而 apply 方法接受的是一个参数数组。

```js
// 把 fn 里的 this 强制指向 target 这个空对象，并给它传入 'arg1'、'arg2' 两个参数
const target = {}
fn.call(target, 'arg1', 'arg2')
fn.apply(target, ['arg1', 'arg2'])
fn.bind(target, 'arg1', 'arg2')()
```

这里可以参考：

<iframe src="//player.bilibili.com/player.html?isOutside=true&aid=716615918&bvid=BV1XX4y1w7R6&cid=365783194&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" height='400px'width='80%'></iframe>

#### 构造函数绑定

当一个函数被用作构造函数（使用 `new` 关键字）时，无论构造函数是在哪个对象上被访问的，其 `this` 都会被绑定到正在构造的新对象上。除非构造函数返回另一个非原始值，不然 `this` 的值会成为 `new` 表达式的值：

```js
function C() {
  this.a = 37
}

const o = new C()
console.log(o.a) // 37
```

#### 类与静态上下文

类构造函数总是通过 `new` 调用，`this` 是正在创建的新实例。实例方法的行为像对象字面量中的方法，`this` 是方法被访问的对象；如果方法没有转移到另一个对象，通常是类的一个实例。

静态方法不是实例的属性，而是类本身的属性，因此静态方法中的 `this` 是类（或子类）：

```js
class Counter {
  static count = 0

  static increment() {
    this.count++
  }
}

Counter.increment()
console.log(Counter.count) // 1
```

回调函数中的 `this` 由调用回调的 API 决定。数组的迭代方法、`Promise` 构造函数等通常以 `undefined` 作为 `this` 调用回调；数组迭代方法还接受一个可选的 `thisArg` 参数，用来指定回调的 `this`。

### 箭头函数

箭头函数表达式相比函数表达式具有较短的语法，且没有它自己的 `this`、`arguments`、`super` 和 `new.target`。箭头函数总是匿名的。有两个因素会影响对箭头函数的引入：**更简洁的函数**和 `this` 的**无绑定性**。

在一些函数模式中，更简洁的函数很受欢迎：

```js
const a = ['Hydrogen', 'Helium', 'Lithium', 'Beryllium']

const a2 = a.map(function (s) {
  return s.length
})
console.log(a2) // [8, 6, 7, 9]

const a3 = a.map((s) => s.length)
console.log(a3) // [8, 6, 7, 9]
```

在箭头函数出现之前，每一个新函数都定义了自己的 `this` 值。这在面向对象的编程风格中并不理想：

```js
function Person() {
  this.age = 0

  setInterval(function growUp() {
    // 在非严格模式下，growUp() 函数将 `this` 定义为“全局对象”
    // 这里的 this 不是 Person 里的那个
    this.age++
  }, 1000)
}
```

在 ECMAScript 3/5 中，通过把 `this` 的值赋值给一个变量可以修复这个问题：

```js
function Person() {
  const self = this
  self.age = 0

  setInterval(function growUp() {
    self.age++
  }, 1000)
}
```

#### 箭头函数中的 this

箭头函数不会创建自己的 `this`，它保留闭合词法上下文的 `this` 值（也就是说它的 this 只取决包裹箭头函数的第一个普通函数的 this）

箭头函数没有自己的 `this`，而是使用封闭执行上下文的 `this` 值：

```js
function Person() {
  this.age = 0

  setInterval(() => {
    // 不产生新绑定，沿链去 Person 那次调用里拿
    // 这里的 `this` 正确地指向 person 对象
    this.age++
  }, 1000)
}
```

使用 `call()`、`bind()` 或 `apply()` 调用箭头函数时，`thisArg` 参数会被忽略：

```js
const globalObject = this // window
const foo = () => this

console.log(foo() === globalObject) // true
console.log(foo.call({ name: 'obj' }) === globalObject) // true
console.log(foo.apply({ name: 'obj' }) === globalObject) // true
console.log(foo.bind({ name: 'obj' })() === globalObject) // true
```

箭头函数的 this 绑定是无法通过 call、apply、bind 方法修改的。且因为箭头函数没有构造函数 constructor，所以也不可以使用 new 调用，即不能作为构造函数，否则会报错。

### 高阶函数

函数在 JavaScript 中可以作为参数传递、作为返回值返回、存入对象或数组。接收函数作为参数、或返回函数的函数通常称为**高阶函数**。数组的 `map()`、`filter()`、`reduce()`、`sort()` 都接受回调函数；闭包解释了回调为什么能“记住”创建时的变量。

#### map / reduce

`map()` 对每个元素执行回调，把返回值组成一个新数组，长度与原数组一致：

```js
const numbers = [1, 2, 3, 4]
const doubled = numbers.map((x) => x * 2)
// [2, 4, 6, 8]

const strings = numbers.map(String)
// ["1", "2", "3", "4"]
```

`map()` 的回调接收三个参数：当前元素、索引、原数组。直接把接受多个参数的函数传给 `map()` 容易踩坑，因为 `map()` 会把索引当作第二个参数传进去：

```js
;['1', '2', '3'].map(parseInt)
// [1, NaN, NaN]
// parseInt("1", 0) -> 1
// parseInt("2", 1) -> NaN
// parseInt("3", 2) -> NaN
```

正确写法是显式包一层：

```js
;['1', '2', '3'].map((x) => parseInt(x, 10))
// [1, 2, 3]
```

`reduce()` 把数组元素两两递归处理，最终计算成一个单一结果。回调接收累积器、当前值、当前索引和原数组；第二个参数是累积器的初始值：

```js
const total = [1, 2, 3, 4].reduce((acc, x) => acc + x, 0)
// 10

const product = [1, 2, 3, 4].reduce((acc, x) => acc * x, 1)
// 24
```

没有提供初始值时，累积器从第一个元素开始，当前值从第二个元素开始。空数组且没有初始值会抛出 `TypeError`。

`reduce()` 可以实现 `map()` 和 `filter()`，这也说明了高阶函数之间的等价关系：

```js
const map = (arr, fn) => arr.reduce((acc, x) => [...acc, fn(x)], [])
const filter = (arr, fn) => arr.reduce((acc, x) => (fn(x) ? [...acc, x] : acc), [])
```

#### filter

`filter()` 用谓词函数筛选元素，回调返回 `true` 的元素组成新数组，返回 `false` 的元素被丢弃。原数组不变：

```js
const numbers = [1, 2, 3, 4, 5, 6]
const evens = numbers.filter((x) => x % 2 === 0)
// [2, 4, 6]
```

用 `filter()` 去重，利用 `indexOf()` 只返回第一个匹配位置：

```js
const unique = (arr) => arr.filter((x, i) => arr.indexOf(x) === i)
unique([1, 2, 1, 3, 2]) // [1, 2, 3]
```

筛选素数：

```js
const isPrime = (n) => {
  if (n < 2) return false
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false
  }
  return true
}

;[2, 3, 4, 5, 6, 7].filter(isPrime) // [2, 3, 5, 7]
```

#### sort

`sort()` 默认把元素转换为字符串，再按 UTF-16 码元顺序比较。这会让数字排序出现反直觉的结果：

```js
;[10, 2, 1].sort()
// [1, 10, 2]，因为 "10" < "2"
```

数字排序必须提供比较函数：

```js
;[10, 2, 1].sort((a, b) => a - b)
// [1, 2, 10]
```

比较函数的契约是：返回负数表示 `a` 排在 `b` 前面，返回正数表示 `a` 排在 `b` 后面，返回 `0` 表示两者顺序不变。按对象属性排序：

```js
const users = [
  { name: 'Ada', age: 36 },
  { name: 'Bob', age: 24 },
  { name: 'Cara', age: 30 },
]

users.sort((a, b) => a.age - b.age)
// Bob, Cara, Ada
```

现代 JavaScript 引擎的 `sort()` 是稳定排序：比较结果相等的元素会保持原来的相对顺序。`sort()` 会原地修改数组并返回同一个数组的引用，需要保留原数组时应先复制。

#### every / some / find / forEach

`every()` 和 `some()` 都返回布尔值，并且会短路：`every()` 遇到第一个 `false` 就停止，`some()` 遇到第一个 `true` 就停止：

```js
const numbers = [1, 2, 3, 4]

numbers.every((x) => x > 0) // true
numbers.every((x) => x > 2) // false

numbers.some((x) => x > 3) // true
numbers.some((x) => x > 10) // false
```

`find()` 返回第一个满足条件的元素，`findIndex()` 返回它的索引；找不到时分别返回 `undefined` 和 `-1`。它们与 `indexOf()` 的区别是：`find()`/`findIndex()` 接受谓词函数，`indexOf()` 按严格相等查找值：

```js
const users = [{ id: 1 }, { id: 2 }, { id: 3 }]

users.find((u) => u.id === 2) // { id: 2 }
users.findIndex((u) => u.id === 2) // 1
users.findIndex((u) => u.id === 9) // -1
```

`forEach()` 对每个元素执行回调并返回 `undefined`。它不能 `break`，也不能用 `return` 提前结束整个循环；需要提前终止时应使用 `for...of`、`some()` 或 `every()`：

```js
;[1, 2, 3].forEach((x) => {
  if (x === 2) return // 只跳过本次回调，不会结束循环
  console.log(x)
})
// 1
// 3
```

## 生成器

### 生成器函数

虽然自定义迭代器是一个有用的工具，但由于需要显式地维护其内部状态，因此创建时要格外谨慎。**生成器函数**（Generator 函数）提供了一个强大的替代选择：它允许定义一个非连续执行的函数作为迭代算法。生成器函数使用 `function*` 语法编写。

最初调用时，生成器函数不执行任何代码，而是返回一种称为**生成器**的特殊迭代器。通过调用 `next()` 方法消耗该生成器时，生成器函数将执行，直至遇到 `yield` 关键字。

可以根据需要多次调用该函数，并且每次都返回一个新的生成器，但每个生成器只能迭代一次。

现在可以调整上面的例子了。此代码的行为并没有改变，但更容易编写和阅读：

```js
function* makeRangeIterator(start = 0, end = Infinity, step = 1) {
  let iterationCount = 0
  for (let i = start; i < end; i += step) {
    iterationCount++
    yield i
  }
  return iterationCount
}
```

### 生成器的控制方法

生成器会**按需**计算它们 `yield` 的值，这使得它们能够高效地表示一个计算成本很高的序列，甚至是前文所示的一个无限序列。

`next()` 方法也接受一个参数用于修改生成器内部状态。传递给 `next()` 的参数值会被 `yield` 接收。注意，传给**第一个** `next()` 的值会被忽略。

下面的是斐波那契数列生成器，它使用了 `next(x)` 来重启序列：

```js
function* fibonacci() {
  let current = 0
  let next = 1
  while (true) {
    const reset = yield current
    ;[current, next] = [next, next + current]
    if (reset) {
      current = 0
      next = 1
    }
  }
}

const sequence = fibonacci()
console.log(sequence.next().value) // 0
console.log(sequence.next().value) // 1
console.log(sequence.next().value) // 1
console.log(sequence.next().value) // 2
console.log(sequence.next().value) // 3
console.log(sequence.next().value) // 5
console.log(sequence.next().value) // 8
console.log(sequence.next(true).value) // 0
console.log(sequence.next().value) // 1
console.log(sequence.next().value) // 1
console.log(sequence.next().value) // 2
```

可以通过调用其 `throw()` 方法强制生成器抛出异常，并传递应该抛出的异常值。这个异常将从当前挂起的生成器的上下文中抛出，就好像当前挂起的 `yield` 是一个 `throw value` 语句。

如果该异常没有在生成器内部被捕获，则它将通过 `throw()` 的调用向上传播，对 `next()` 的后续调用将导致 `done` 属性为 `true`。

生成器的 `return()` 方法可返回给定的值并终结这个生成器。

---

## ED

最后总结本文内容：

- **函数**：函数声明整体提升，表达式不提升；参数按值传递，基本类型复制值、对象复制引用地址，改对象内部对外可见、给形参重新赋值不影响外部；`arguments` 是类数组；默认参数和剩余参数替代手工检查。
- **闭包**：内部函数持有外部函数作用域，外部函数返回后变量仍然存活；循环中 `var` 共享同一环境是经典陷阱，函数工厂或 `let` 可以隔离。
- **this**：默认绑定在严格模式下是 `undefined`，隐式绑定指向调用对象，`call`/`apply`/`bind` 可以显式指定；箭头函数没有自己的 `this`，`new` 绑定到新实例。
- **高阶函数**：`map` 一对一映射，`reduce` 把元素归约为单一值，`filter` 用谓词筛选，`sort` 默认按字符串排序；`every`/`some` 短路，`forEach` 不能 `break`。
- **生成器**：`function*` 与 `yield` 把迭代器状态维护交给引擎，适合按需计算和无限序列。

## 参考

- [函数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions)
- [闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Closures)
- [this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)
- [迭代器和生成器](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Iterators_and_generators)
