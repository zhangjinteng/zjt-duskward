/** @import * as C from 'cannon-es' */
// 约束方程、求解器与接触参数。
import { p, ft, PhysicsShape } from './physics-math.js'
import { U, H, yt, $e, Equation, Qe, RotationalEquation } from './physics-body.js'

var Gl = new p(),
  Dl = new p(),
  Vn = class extends /** @type {typeof C.Equation} */ (Equation) {
    /** @param {C.Body} t @param {C.Body} n @param {number} [e] */
    constructor(t, n, e) {
      ;(e === void 0 && (e = 1e6),
        super(t, n, -e, e),
        (this.axisA = new p()),
        (this.axisB = new p()),
        (this.targetVelocity = 0))
    }
    /** @param {number} t */
    computeB(t) {
      this.a
      let n = this.b
      ;(this.bi, this.bj)
      let axisA = this.axisA,
        axisB = this.axisB,
        jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB
      ;(jacobianElementA.rotational.copy(axisA), axisB.negate(jacobianElementB.rotational))
      let a = this.computeGW() - this.targetVelocity,
        c = this.computeGiMf()
      return -a * n - t * c
    }
  },
  /** @type {typeof import('cannon-es').HingeConstraint} */ HingeConstraint = class extends Qe {
    /** @param {C.Body} t @param {C.Body} n @param {ConstructorParameters<typeof C.HingeConstraint>[2]} [e] */
    constructor(t, n, e) {
      e === void 0 && (e = {})
      let i = typeof e.maxForce < 'u' ? e.maxForce : 1e6,
        o = e.pivotA ? e.pivotA.clone() : new p(),
        r = e.pivotB ? e.pivotB.clone() : new p()
      ;(super(t, o, n, r, i),
        (this.axisA = e.axisA ? e.axisA.clone() : new p(1, 0, 0)).normalize(),
        (this.axisB = e.axisB ? e.axisB.clone() : new p(1, 0, 0)).normalize(),
        (this.collideConnected = !!e.collideConnected))
      let l = (this.rotationalEquation1 = new RotationalEquation(t, n, e)),
        h = (this.rotationalEquation2 = new RotationalEquation(t, n, e)),
        d = (this.motorEquation = new Vn(t, n, i))
      ;((d.enabled = !1), this.equations.push(l, h, d))
    }
    enableMotor() {
      this.motorEquation.enabled = !0
    }
    disableMotor() {
      this.motorEquation.enabled = !1
    }
    /** @param {number} targetVelocity */
    setMotorSpeed(targetVelocity) {
      this.motorEquation.targetVelocity = targetVelocity
    }
    /** @param {number} maxForce */
    setMotorMaxForce(maxForce) {
      ;((this.motorEquation.maxForce = maxForce), (this.motorEquation.minForce = -maxForce))
    }
    update() {
      let bodyA = this.bodyA,
        bodyB = this.bodyB,
        motorEquation = this.motorEquation,
        rotationalEquation1 = this.rotationalEquation1,
        rotationalEquation2 = this.rotationalEquation2,
        r = fa,
        a = ma,
        axisA = this.axisA,
        axisB = this.axisB
      ;(super.update(),
        bodyA.quaternion.vmult(axisA, r),
        bodyB.quaternion.vmult(axisB, a),
        r.tangents(rotationalEquation1.axisA, rotationalEquation2.axisA),
        rotationalEquation1.axisB.copy(a),
        rotationalEquation2.axisB.copy(a),
        this.motorEquation.enabled &&
          (bodyA.quaternion.vmult(this.axisA, motorEquation.axisA), bodyB.quaternion.vmult(this.axisB, motorEquation.axisB)))
    }
  },
  fa = new p(),
  ma = new p(),
  /** @type {typeof import('cannon-es').FrictionEquation} */ FrictionEquation = class extends /** @type {typeof C.Equation} */ (Equation) {
    /** @param {C.Body} t @param {C.Body} n @param {number} e */
    constructor(t, n, e) {
      ;(super(t, n, -e, e), (this.ri = new p()), (this.rj = new p()), (this.t = new p()))
    }
    /** @param {number} t */
    computeB(t) {
      this.a
      let n = this.b
      ;(this.bi, this.bj)
      let e = this.ri,
        i = this.rj,
        o = ya,
        r = va,
        a = this.t
      ;(e.cross(a, o), i.cross(a, r))
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB
      ;(a.negate(jacobianElementA.spatial), o.negate(jacobianElementA.rotational), jacobianElementB.spatial.copy(a), jacobianElementB.rotational.copy(r))
      let h = this.computeGW(),
        d = this.computeGiMf()
      return -h * n - t * d
    }
  },
  ya = new p(),
  va = new p(),
  /** @type {typeof import('cannon-es').ContactMaterial} */ ContactMaterial = class s {
    /** @param {C.Material} t @param {C.Material} n @param {ConstructorParameters<typeof C.ContactMaterial>[2]} e */
    constructor(t, n, e) {
      ;((e = $e.defaults(e, {
        friction: 0.3,
        restitution: 0.3,
        contactEquationStiffness: 1e7,
        contactEquationRelaxation: 3,
        frictionEquationStiffness: 1e7,
        frictionEquationRelaxation: 3,
      })),
        (this.id = s.idCounter++),
        (this.materials = /** @type {[C.Material,C.Material]} */ ([t, n])),
        (this.friction = /** @type {number} */ (e.friction)),
        (this.restitution = /** @type {number} */ (e.restitution)),
        (this.contactEquationStiffness = /** @type {number} */ (e.contactEquationStiffness)),
        (this.contactEquationRelaxation = /** @type {number} */ (e.contactEquationRelaxation)),
        (this.frictionEquationStiffness = /** @type {number} */ (e.frictionEquationStiffness)),
        (this.frictionEquationRelaxation = /** @type {number} */ (e.frictionEquationRelaxation)))
    }
  }
ContactMaterial.idCounter = 0
var /** @type {typeof import('cannon-es').Material} */ nn = class s {
  /** @param {ConstructorParameters<typeof C.Material>[0]} [t] */
  constructor(t) {
    t === void 0 && (t = {})
    let n = ''
    ;(typeof t == 'string' && ((n = t), (t = {})),
      (this.name = n),
      (this.id = s.idCounter++),
      (this.friction = typeof t.friction < 'u' ? /** @type {number} */ (t.friction) : -1),
      (this.restitution = typeof t.restitution < 'u' ? /** @type {number} */ (t.restitution) : -1))
  }
}
nn.idCounter = 0
var Yl = new p(),
  Ul = new p(),
  Xl = new p(),
  $l = new p(),
  Zl = new p(),
  Kl = new p(),
  Ql = new p(),
  Jl = new p(),
  th = new p(),
  eh = new p(),
  nh = new p()
var sh = new p(),
  ih = new p()
new p()
new p()
new p()
var oh = new p(),
  rh = new p(),
  ah = new p()
new yt()
new p()
var ch = new p(),
  lh = new p(),
  hh = [new p(1, 0, 0), new p(0, 1, 0), new p(0, 0, 1)],
  uh = new p()
var dh = new p(),
  ph = new p(),
  fh = new p()
var mh = new p(),
  yh = new p(),
  vh = new p(),
  gh = new p()
var wh = new p(),
  xh = new p(),
  bh = new p()
var /** @type {typeof import('cannon-es').Sphere} */ sn = class extends PhysicsShape {
  /** @param {number} t */
  constructor(t) {
    if (
      (super({
        type: PhysicsShape.types.SPHERE,
      }),
      (this.radius = t !== void 0 ? t : 1),
      this.radius < 0)
    )
      throw new Error('The sphere radius cannot be negative.')
    this.updateBoundingSphereRadius()
  }
  /** @param {number} t @param {C.Vec3} [position2] */
  calculateLocalInertia(t, position2) {
    position2 === void 0 && (position2 = new p())
    let e = (2 * t * this.radius * this.radius) / 5
    return ((position2.x = e), (position2.y = e), (position2.z = e), position2)
  }
  volume() {
    return (4 * Math.PI * Math.pow(this.radius, 3)) / 3
  }
  updateBoundingSphereRadius() {
    this.boundingSphereRadius = this.radius
  }
  /** @param {C.Vec3} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Vec3} i */
  calculateWorldAABB(t, n, e, i) {
    let radius = this.radius,
      /** @type {('x'|'y'|'z')[]} */
      r = ['x', 'y', 'z']
    for (let index = 0; index < r.length; index++) {
      let c = r[index]
      ;((e[c] = t[c] - radius), (i[c] = t[c] + radius))
    }
  }
}
var Mh = new p(),
  zh = new p()
var Ah = new p(),
  kh = new p(),
  Bh = new p(),
  Eh = new p(),
  Sh = new p(),
  Ch = new p(),
  Ih = new p()
var /** @type {typeof import('cannon-es').Plane} */ on = class extends PhysicsShape {
    constructor() {
      ;(super({
        type: PhysicsShape.types.PLANE,
      }),
        (this.worldNormal = new p()),
        (this.worldNormalNeedsUpdate = !0),
        (this.boundingSphereRadius = Number.MAX_VALUE))
    }
    /** @param {C.Quaternion} t */
    computeWorldNormal(t) {
      let worldNormal = this.worldNormal
      ;(worldNormal.set(0, 0, 1), t.vmult(worldNormal, worldNormal), (this.worldNormalNeedsUpdate = !1))
    }
    /** @param {number} t @param {C.Vec3} [n] */
    calculateLocalInertia(t, n) {
      return (n === void 0 && (n = new p()), n)
    }
    volume() {
      return Number.MAX_VALUE
    }
    /** @param {C.Vec3} position2 @param {C.Quaternion} n @param {C.Vec3} position3 @param {C.Vec3} position4 */
    calculateWorldAABB(position2, n, position3, position4) {
      ;(Bt.set(0, 0, 1), n.vmult(Bt, Bt))
      let MAX_VALUE = Number.MAX_VALUE
      ;(position3.set(-MAX_VALUE, -MAX_VALUE, -MAX_VALUE),
        position4.set(MAX_VALUE, MAX_VALUE, MAX_VALUE),
        Bt.x === 1 ? (position4.x = position2.x) : Bt.x === -1 && (position3.x = position2.x),
        Bt.y === 1 ? (position4.y = position2.y) : Bt.y === -1 && (position3.y = position2.y),
        Bt.z === 1 ? (position4.z = position2.z) : Bt.z === -1 && (position3.z = position2.z))
    }
    updateBoundingSphereRadius() {
      this.boundingSphereRadius = Number.MAX_VALUE
    }
  },
  Bt = new p()
var Fh = new p(),
  Th = new p(),
  Ph = new p(),
  _h = new p(),
  Rh = new p(),
  Nh = new p(),
  qh = new p(),
  Lh = new p(),
  Wh = new p()
var Vh = new p(),
  jh = new ft()
var Oh = new p(),
  Hh = new ft(),
  Gh = new p(),
  Dh = new p(),
  Yh = new p(),
  Uh = new p(),
  Xh = new p(),
  $h = new p(),
  Zh = new p(),
  Kh = new ft(),
  Qh = new p(),
  Jh = new U(),
  tu = new ft(),
  jn = class {
    constructor() {
      this.equations = /** @type {C.Equation[]} */ ([])
    }
    /** @param {number} t @param {C.World} n */
    solve(t, n) {
      return 0
    }
    /** @param {C.Equation} t */
    addEquation(t) {
      t.enabled && !t.bi.isTrigger && !t.bj.isTrigger && this.equations.push(t)
    }
    /** @param {C.Equation} t */
    removeEquation(t) {
      let equations = this.equations,
        e = equations.indexOf(t)
      e !== -1 && equations.splice(e, 1)
    }
    removeAllEquations() {
      this.equations.length = 0
    }
  },
  /** @type {typeof import('cannon-es').GSSolver} */ GSSolver = class extends jn {
    constructor() {
      ;(super(), (this.iterations = 10), (this.tolerance = 1e-7))
    }
    /** @param {number} t @param {C.World} n */
    solve(t, n) {
      let e = 0,
        iterations = this.iterations,
        o = this.tolerance * this.tolerance,
        equations = this.equations,
        a = equations.length,
        bodies = n.bodies,
        l = bodies.length,
        h = t,
        d,
        u,
        f,
        m,
        g,
        y
      if (a !== 0) for (let index = 0; index !== l; index++) bodies[index].updateSolveMassProperties()
      let w = wa,
        v = xa,
        b = ga
      ;((w.length = a), (v.length = a), (b.length = a))
      for (let index2 = 0; index2 !== a; index2++) {
        let equation = equations[index2]
        ;((b[index2] = 0), (v[index2] = /** @type {C.Equation & {computeB(step:number):number}} */ (equation).computeB(h)), (w[index2] = 1 / equation.computeC()))
      }
      if (a !== 0) {
        for (let index3 = 0; index3 !== l; index3++) {
          let body = bodies[index3],
            vlambda = body.vlambda,
            wlambda = body.wlambda
          ;(vlambda.set(0, 0, 0), wlambda.set(0, 0, 0))
        }
        for (e = 0; e !== iterations; e++) {
          m = 0
          for (let index4 = 0; index4 !== a; index4++) {
            let equation2 = equations[index4]
            ;((d = v[index4]),
              (u = w[index4]),
              (y = b[index4]),
              (g = equation2.computeGWlambda()),
              (f = u * (d - g - equation2.eps * y)),
              y + f < equation2.minForce ? (f = equation2.minForce - y) : y + f > equation2.maxForce && (f = equation2.maxForce - y),
              (b[index4] += f),
              (m += f > 0 ? f : -f),
              equation2.addToWlambda(f))
          }
          if (m * m < o) break
        }
        for (let A = 0; A !== l; A++) {
          let body2 = bodies[A],
            velocity = body2.velocity,
            angularVelocity = body2.angularVelocity
          ;(body2.vlambda.vmul(body2.linearFactor, body2.vlambda),
            velocity.vadd(body2.vlambda, velocity),
            body2.wlambda.vmul(body2.angularFactor, body2.wlambda),
            angularVelocity.vadd(body2.wlambda, angularVelocity))
        }
        let M = equations.length,
          z = 1 / h
        for (; M--;) equations[M].multiplier = b[M] * z
      }
      return e
    }
  },
  /** @type {number[]} */
  ga = [],
  /** @type {number[]} */
  wa = [],
  /** @type {number[]} */
  xa = []
var STATIC = H.STATIC

export { HingeConstraint, FrictionEquation, ContactMaterial, nn, sn, on, GSSolver }
