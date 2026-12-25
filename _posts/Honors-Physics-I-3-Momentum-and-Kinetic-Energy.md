---
title: Honors Physics I - 3 Momentum and Kinetic Energy
tags:
  - Momentum
  - Kinetic Energy
  - Power
  - Work
categories:
  - Physics
  - Honors Physics I
  - Note
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260915212144735.png
abbrlink: 1705179011
date: 2026-09-15T21:21:56.000Z
---


# Honors Physics I - 3 Momentum and Kinetic Energy

## Center of Mass (com)

The motion of the mass point is simple. And all other points rotate around this point. 
$$
x_{com}=\frac{m_2}{m_1+m_2}d=\frac{m_1x_1+m_2x_2}{m_1+m_2}
$$
For many particles and in higher dimensions : 
$$
\vec r_{com}=\frac 1 M \sum_{i=1}^nm_i\vec{r_i}
$$
_Usually, the_ $\sum_{i=1}^nm_i\vec{r_i}$ _is called the **moment**_

For solid bodies:
$$
x_{com}=\frac 1 M\int x\, dm
$$
Or choose an origin, and then:
$$
\vec r_{com}=\frac 1 M\int \vec r_i\, dx
$$
If we limit ourselves to uniform density. 
$$
\rho=\frac M V\\
x_{com}=\frac 1 V\int x\, dV
$$
_Remember when add or remove things, the total mass will be changed_

### Newton's Second Law for a System of Particles

Center of mass motion continues **unaffected by forces internal** to a system. 

_Because of the Newton's third law, the internal force push to each internal object can be eliminated, only the external forces will be remained_
$$
\vec F_{net}=M\vec a_{net}=M\ddot{\vec r}
$$

## Kinetic Energy

### Energy

- A scalar quantity
- Conserve in a closed system

### Kinetic Energy

$$
K=\frac 1 2 mv^2
$$

The unit of kinetic energy is a **joule** (J) $1J=1kg\cdot m^2/s^2$

**Work** $W$ is energy **transferred**. Transfer to the object is positive work, while transferred from the object is negative work. 
$$
\frac 1 2mv^2-\frac 1 2mv_0^2=F_xd\\
W=F_xd
$$
For an angle $\phi$ between force and displacement : 
$$
W=Fd\cos \phi\\
W=\vec F\cdot \vec d
$$

### Work by Spring Force

- **Relaxed state** : no force is applied
- Stretch and extend the spring it resists : **restoring force**

**Hooke's law** : $\vec F_s=-k\vec d$, where $k$ is the **spring constant**. 
$$
W_s=\int_{x_i}^{x_f}F_xdx=(-\frac 1 2k)(x_f^2-x_i^2)=\frac 1 2k x_i^2-\frac 1 2 kx_f^2
$$

### Work by a General Variable Force

$$
dW=F(x)dx\\
\int_i^fdW=\int_{x_i}^{x_f}F(x)dx
$$

## Power

$$
P_{avg}=\frac W {\Delta t}\\[10px]
P=\frac {dW}{dt}
$$

Or : 
$$
P=F\cos \phi(\dfrac{dx}{dt})\\
P=\vec F\cdot \vec v
$$

## Linear Momentum

$$
\vec p =m\vec v\\
\vec F_{net}=m\vec a=m\dfrac{d\vec v}{dt}=\frac {d\vec p}{dt}
$$

### Collision and Impulse

$$
\vec J=\int_{t_i}^{t_f}\vec F(t)dt
$$

_Don't confuse with work, the impulse is integrated by time_
$$
\Delta \vec p=\vec J
$$
If no net external force, the $\vec P$ is a **constant**. This is called the **law of conservation of linear momentum**. 

### Momentum and Kinetic Energy in Collisions

- **Elastic collisions**
  - Total kinetic energy is unchanged
- **Inelastic collisions** : some energy is transferred
- **Completely inelastic collisions**
  - The objects stick together
  - Greatest loss of kinetic energy

### Elastic Collisions in One Dimension

For a **stationary** target : 
$$
v_{1f}=\frac{m_1-m_2}{m_1+m_2}v_{1i}\\
v_{2f}=\frac{2m_1}{m_1+m_2}v_{1i}
$$

- If $m_2>>m_1$, the first object will bounce back
- If $m_1>>m_2$, then $v_{2f}\approx 2v_{1i}$

### Collisions in Two Dimensions

A  **glancing collision** : 

![image-20260915113357685](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260915212144735.png)

- Along $x$ 
- Along $y$
- Energy

Sometimes the $\theta$ can be determined by $R_1,R_2$ and $D$. 

### Rocket

The ejection of mass from the rocket's rear increases the rocket's speed. 
$$
P_i=P_f\\
Mv=-dM\,U+(M+dM)(v+dv)
$$
while $U$ is the velocity in the **inertial reference frame** 

The first rocket equation : 
$$
-\frac {dM}{dt}\cdot v_{rel}=\frac{Mdv}{d_t} \to Rv_{rel}=Ma
$$
The second rocket equation : 
$$
v_f-v_i=v_{rel}\ln\frac{M_i}{M_f}
$$
