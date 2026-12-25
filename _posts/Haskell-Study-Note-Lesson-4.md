---
title: Haskell Study Note (Lesson 4)
abbrlink: 3462846219
date: 2026-07-02T20:11:45.000Z
tags:
  - Haskell
  - 函数式编程
  - 条件语句
categories:
  - Computer Science
  - Haskell
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702193741529.png
---
# Haskell Study Note (Lesson 4)

# Lesson 4 Conditionals & Branching

## Basic if - else Expressions

The basic structure of if-else is :

```haskell
if conidition
then resultWhenTrue
else resultWhenfalse
```

For example, to judge whether a number is positive : 

```haskell
isPossive :: Int -> String
isPossive n = 
    if n > 0
    then "Yes"
    else "No"
```

## Guard in Depth

Basic grammar : 

```haskell
functionName args
  | condition1 = result1
  | condition2 = result2
  | otherwise  = defaultResult
```

Note that the **otherwise** (Default Branch) is neccesary. 

An example : 

```hask
isPossive :: Int -> String
isPossive n 
    | n > 0  = "Positive"
    | n < 0  = "Negative"
    | otherwise = "Zeor"
```

## Practice : Smart Shopping Assitant

```haskell
shoppingAssistant :: Double -> (Double, String)
shoppingAssistant amount 
    | amount >= 500 = 
        let final = amount * 0.8
        in (final, "Free shipping + 20 % off")
    | amount >= 300 = 
        let final = amount * 0.9 + 30 
        in (final, "Shipping fee added + 10 % off")
    | otherwise = 
        let final = amount + 30
        in (final, "No discount, shipping fee added")



main :: IO ()
main = do
    let a = 400.0
    print (shoppingAssistant(a))
```

Note : 

1. To use guard, note the place of your = 
2. To output Triple, you can use **print** instead of putStrLn
