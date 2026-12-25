---
title: '[Lecture Note] Positional Source Coding for Sparse Data'
abbrlink: 4094753748
date: 2026-08-05T12:13:39.000Z
tags:
  - Data
categories:
  - Lecture Note
  - UG Lecture (Year 1)
  - Academic Lecture
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232721.png
---


# [Lecture Note] Positional Source Coding  for Sparse Data

## Motivation

The data regime has changed:

- High-dimensinal
- Structured
- Large-volume
- Unknown distribution

Sparse and Structured Data are everywhere: 

- images and video
- event-triggered sensing and cyber-physical systems
- Large learning models and distributed learning

From data to bits : why source coding ?

## Source-Coding Fundations

Theorem :

> Claude Shannon

![image-20260805110458903](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232715.png)

### Fixed-Length Binary Representation -- Simple but wasteful

![image-20260805110741785](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232716.png)

Every outocome costs $b$ bits. Total Length $=Nb$

Two design Lessons from Shannon:

1.  vector source coding is necessary
2.  Optimal coding depends on the source distribution

Can we approach entropy utilizing data structures ? 

Target : a vector code that learns what it needs from the current data vector itself

### Unary Coding -- The simplest variable-length code

![image-20260805111030031](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232717.png)

### Run-Length Coding  -- Encode Repetition, Not every symbol

![image-20260805111243935](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232718.png)

When a sequences are very regular

Powerful when the original have long runs 

### Elias Gamma Coding - Universal Interger Coding

1. For $n$, let $k=\lfloor\log _2 n\rfloor$
2. Write $k$ leading zeros followed by the biany representation of $n$

![image-20260805111519031](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232719.png)

### Golomb Coding -- Match GEometric Run lengths

![image-20260805111629054](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232720.png)

### Arithmetic Coding - Encode a Squence as an interval

![image-20260805111739142](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232721.png)

### Huffman Coding - Optimal Symbol - Wise Prefix Coding

1. Merge the two least-probable nodes
2. Repeat until one hinary tree remains
3. Read root-to-leaf paths as prefix free codewords

But changing models require rebuilding or adaptation

### The Trade-off of the calssical Schemes

![image-20260805112111020](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232722.png)

_Run-length representation is a transform; its efficiency depends on the run code_

### Continuous sources - Quantization and Rate-Distortion

![image-20260805112316370](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232723.png)

Choose quantization levels thar are accurate

### Lloyd's Algorithm - A practical distortion-minmizing quantize

1. Initialize
2. assign
3. update centroids
4. convergence

## Proposed Positional Source-Coding Scheme

### Discrete System Model and Design Goal

Discrete inputs first -> continuous-valued sources next

### Frequency Information - The Type Vector

Type definition:
$$
t(x)=\sum \delta(x_n-l)
$$
The type reveals: 

- level ordering

### Position Information  - One support per value

![image-20260805112754592](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232724.png)

### Shrink the supports, then encode their runs

![image-20260805113103129](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260805120232725.png)

### Continuous-Valued Inputs -- Quantize for compressibility

## Performance Analysis and Numerical Evidence

### Theorem 1 - Rate of each indexed support

Empirical types converge to the unknown probablities, so $M_t$ is selected directly from the data

### Near Entropy Without a New Codebook

simpler data-derived setup and lower codebook burden - not uncoditional asymptotic dominance

### When does the Gap become Small ? 

c- Dominant sources

### discrete sources - approaching the entropy benchmark

### Model Compression for Federated Learning

Real-World Text compression

- Beats Huffman on all six copora

## Conclusion and Code-Domain Computation outlook

Takeaway

1. What + where : values that occur -- and their positions

2. shrinking supports : exposes run-length structure at every level

3. Lossless + data0adaptive : near entropy under the stated saymptotic model

4. favorable regimes

   dominant and sparse outcome distributions

5. Extensions

   Quantized continuouss data, models and text

- Outlook I - Addition directyly on types and supports

- Outlook II - Multiplication and a research agenda



