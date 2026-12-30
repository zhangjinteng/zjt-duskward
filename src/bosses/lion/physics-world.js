// 碰撞接触、物理世界和事件调度。
import { p, ft, ArrayCollisionMatrix, Xe, PhysicsQuaternion, PhysicsShape } from './physics-math.js'
import { U, H, NaiveBroadphase, RaycastResult, yt, ContactEquation, RotationalEquation } from './physics-body.js'
import { HingeConstraint, FrictionEquation, ContactMaterial, nn, GSSolver } from './physics-constraints.js'

var Hn = class {
    constructor() {
      ;((this.objects = []), (this.type = Object))
    }
    release() {
      let t = arguments.length
      for (let index = 0; index !== t; index++) this.objects.push(index < 0 || arguments.length <= index ? void 0 : arguments[index])
      return this
    }
    get() {
      return this.objects.length === 0 ? this.constructObject() : this.objects.pop()
    }
    constructObject() {
      throw new Error('constructObject() not implemented in this Pool subclass yet!')
    }
    resize(t) {
      let objects = this.objects
      for (; objects.length > t;) objects.pop()
      for (; objects.length < t;) objects.push(this.constructObject())
      return this
    }
  },
  Gn = class extends Hn {
    constructor() {
      ;(super(...arguments), (this.type = p))
    }
    constructObject() {
      return new p()
    }
  },
  Z = {
    sphereSphere: PhysicsShape.types.SPHERE,
    spherePlane: PhysicsShape.types.SPHERE | PhysicsShape.types.PLANE,
    boxBox: PhysicsShape.types.BOX | PhysicsShape.types.BOX,
    sphereBox: PhysicsShape.types.SPHERE | PhysicsShape.types.BOX,
    planeBox: PhysicsShape.types.PLANE | PhysicsShape.types.BOX,
    convexConvex: PhysicsShape.types.CONVEXPOLYHEDRON,
    sphereConvex: PhysicsShape.types.SPHERE | PhysicsShape.types.CONVEXPOLYHEDRON,
    planeConvex: PhysicsShape.types.PLANE | PhysicsShape.types.CONVEXPOLYHEDRON,
    boxConvex: PhysicsShape.types.BOX | PhysicsShape.types.CONVEXPOLYHEDRON,
    sphereHeightfield: PhysicsShape.types.SPHERE | PhysicsShape.types.HEIGHTFIELD,
    boxHeightfield: PhysicsShape.types.BOX | PhysicsShape.types.HEIGHTFIELD,
    convexHeightfield: PhysicsShape.types.CONVEXPOLYHEDRON | PhysicsShape.types.HEIGHTFIELD,
    sphereParticle: PhysicsShape.types.PARTICLE | PhysicsShape.types.SPHERE,
    planeParticle: PhysicsShape.types.PLANE | PhysicsShape.types.PARTICLE,
    boxParticle: PhysicsShape.types.BOX | PhysicsShape.types.PARTICLE,
    convexParticle: PhysicsShape.types.PARTICLE | PhysicsShape.types.CONVEXPOLYHEDRON,
    cylinderCylinder: PhysicsShape.types.CYLINDER,
    sphereCylinder: PhysicsShape.types.SPHERE | PhysicsShape.types.CYLINDER,
    planeCylinder: PhysicsShape.types.PLANE | PhysicsShape.types.CYLINDER,
    boxCylinder: PhysicsShape.types.BOX | PhysicsShape.types.CYLINDER,
    convexCylinder: PhysicsShape.types.CONVEXPOLYHEDRON | PhysicsShape.types.CYLINDER,
    heightfieldCylinder: PhysicsShape.types.HEIGHTFIELD | PhysicsShape.types.CYLINDER,
    particleCylinder: PhysicsShape.types.PARTICLE | PhysicsShape.types.CYLINDER,
    sphereTrimesh: PhysicsShape.types.SPHERE | PhysicsShape.types.TRIMESH,
    planeTrimesh: PhysicsShape.types.PLANE | PhysicsShape.types.TRIMESH,
  },
  Dn = class {
    get [Z.sphereSphere]() {
      return this.sphereSphere
    }
    get [Z.spherePlane]() {
      return this.spherePlane
    }
    get [Z.boxBox]() {
      return this.boxBox
    }
    get [Z.sphereBox]() {
      return this.sphereBox
    }
    get [Z.planeBox]() {
      return this.planeBox
    }
    get [Z.convexConvex]() {
      return this.convexConvex
    }
    get [Z.sphereConvex]() {
      return this.sphereConvex
    }
    get [Z.planeConvex]() {
      return this.planeConvex
    }
    get [Z.boxConvex]() {
      return this.boxConvex
    }
    get [Z.sphereHeightfield]() {
      return this.sphereHeightfield
    }
    get [Z.boxHeightfield]() {
      return this.boxHeightfield
    }
    get [Z.convexHeightfield]() {
      return this.convexHeightfield
    }
    get [Z.sphereParticle]() {
      return this.sphereParticle
    }
    get [Z.planeParticle]() {
      return this.planeParticle
    }
    get [Z.boxParticle]() {
      return this.boxParticle
    }
    get [Z.convexParticle]() {
      return this.convexParticle
    }
    get [Z.cylinderCylinder]() {
      return this.convexConvex
    }
    get [Z.sphereCylinder]() {
      return this.sphereConvex
    }
    get [Z.planeCylinder]() {
      return this.planeConvex
    }
    get [Z.boxCylinder]() {
      return this.boxConvex
    }
    get [Z.convexCylinder]() {
      return this.convexConvex
    }
    get [Z.heightfieldCylinder]() {
      return this.heightfieldCylinder
    }
    get [Z.particleCylinder]() {
      return this.particleCylinder
    }
    get [Z.sphereTrimesh]() {
      return this.sphereTrimesh
    }
    get [Z.planeTrimesh]() {
      return this.planeTrimesh
    }
    constructor(world) {
      ;((this.contactPointPool = []),
        (this.frictionEquationPool = []),
        (this.result = []),
        (this.frictionResult = []),
        (this.v3pool = new Gn()),
        (this.world = world),
        (this.currentContactMaterial = world.defaultContactMaterial),
        (this.enableFrictionReduction = !1))
    }
    createContactEquation(t, n, e, i, o, r) {
      let a
      ;(this.contactPointPool.length
        ? ((a = this.contactPointPool.pop()), (a.bi = t), (a.bj = n))
        : (a = new ContactEquation(t, n)),
        (a.enabled =
          t.collisionResponse && n.collisionResponse && e.collisionResponse && i.collisionResponse))
      let currentContactMaterial = this.currentContactMaterial
      ;((a.restitution = currentContactMaterial.restitution),
        a.setSpookParams(currentContactMaterial.contactEquationStiffness, currentContactMaterial.contactEquationRelaxation, this.world.dt))
      let l = e.material || t.material,
        h = i.material || n.material
      return (
        l && h && l.restitution >= 0 && h.restitution >= 0 && (a.restitution = l.restitution * h.restitution),
        (a.si = o || e),
        (a.sj = r || i),
        a
      )
    }
    createFrictionEquationsFromContact(t, n) {
      let e = t.bi,
        i = t.bj,
        o = t.si,
        r = t.sj,
        world = this.world,
        currentContactMaterial = this.currentContactMaterial,
        friction = currentContactMaterial.friction,
        h = o.material || e.material,
        d = r.material || i.material
      if ((h && d && h.friction >= 0 && d.friction >= 0 && (friction = h.friction * d.friction), friction > 0)) {
        let u = friction * (world.frictionGravity || world.gravity).length(),
          f = e.invMass + i.invMass
        f > 0 && (f = 1 / f)
        let frictionEquationPool = this.frictionEquationPool,
          g = frictionEquationPool.length ? frictionEquationPool.pop() : new FrictionEquation(e, i, u * f),
          y = frictionEquationPool.length ? frictionEquationPool.pop() : new FrictionEquation(e, i, u * f)
        return (
          (g.bi = y.bi = e),
          (g.bj = y.bj = i),
          (g.minForce = y.minForce = -u * f),
          (g.maxForce = y.maxForce = u * f),
          g.ri.copy(t.ri),
          g.rj.copy(t.rj),
          y.ri.copy(t.ri),
          y.rj.copy(t.rj),
          t.ni.tangents(g.t, y.t),
          g.setSpookParams(currentContactMaterial.frictionEquationStiffness, currentContactMaterial.frictionEquationRelaxation, world.dt),
          y.setSpookParams(currentContactMaterial.frictionEquationStiffness, currentContactMaterial.frictionEquationRelaxation, world.dt),
          (g.enabled = y.enabled = t.enabled),
          n.push(g, y),
          !0
        )
      }
      return !1
    }
    createFrictionFromAverage(t) {
      let n = this.result[this.result.length - 1]
      if (!this.createFrictionEquationsFromContact(n, this.frictionResult) || t === 1) return
      let e = this.frictionResult[this.frictionResult.length - 2],
        i = this.frictionResult[this.frictionResult.length - 1]
      ;(Dt.setZero(), re.setZero(), ae.setZero())
      let o = n.bi
      n.bj
      for (let index = 0; index !== t; index++)
        ((n = this.result[this.result.length - 1 - index]),
          n.bi !== o
            ? (Dt.vadd(n.ni, Dt), re.vadd(n.ri, re), ae.vadd(n.rj, ae))
            : (Dt.vsub(n.ni, Dt), re.vadd(n.rj, re), ae.vadd(n.ri, ae)))
      let r = 1 / t
      ;(re.scale(r, e.ri),
        ae.scale(r, e.rj),
        i.ri.copy(e.ri),
        i.rj.copy(e.rj),
        Dt.normalize(),
        Dt.tangents(e.t, i.t))
    }
    getContacts(t, n, e, i, contactPointPool, frictionResult, frictionEquationPool) {
      ;((this.contactPointPool = contactPointPool),
        (this.frictionEquationPool = frictionEquationPool),
        (this.result = i),
        (this.frictionResult = frictionResult))
      let c = za,
        l = Aa,
        h = ba,
        d = Ma
      for (let index = 0, f = t.length; index !== f; index++) {
        let m = t[index],
          g = n[index],
          y = null
        m.material && g.material && (y = e.getContactMaterial(m.material, g.material) || null)
        let w =
          (m.type & H.KINEMATIC && g.type & H.STATIC) ||
          (m.type & H.STATIC && g.type & H.KINEMATIC) ||
          (m.type & H.KINEMATIC && g.type & H.KINEMATIC)
        for (let index2 = 0; index2 < m.shapes.length; index2++) {
          ;(m.quaternion.mult(m.shapeOrientations[index2], c),
            m.quaternion.vmult(m.shapeOffsets[index2], h),
            h.vadd(m.position, h))
          let shape = m.shapes[index2]
          for (let index3 = 0; index3 < g.shapes.length; index3++) {
            ;(g.quaternion.mult(g.shapeOrientations[index3], l),
              g.quaternion.vmult(g.shapeOffsets[index3], d),
              d.vadd(g.position, d))
            let shape2 = g.shapes[index3]
            if (
              !(
                shape.collisionFilterMask & shape2.collisionFilterGroup &&
                shape2.collisionFilterMask & shape.collisionFilterGroup
              ) ||
              h.distanceTo(d) > shape.boundingSphereRadius + shape2.boundingSphereRadius
            )
              continue
            let A = null
            ;(shape.material && shape2.material && (A = e.getContactMaterial(shape.material, shape2.material) || null),
              (this.currentContactMaterial = A || y || e.defaultContactMaterial))
            let x = shape.type | shape2.type,
              C = this[x]
            if (C) {
              let B = !1
              ;(shape.type < shape2.type
                ? (B = C.call(this, shape, shape2, h, d, c, l, m, g, shape, shape2, w))
                : (B = C.call(this, shape2, shape, d, h, l, c, g, m, shape, shape2, w)),
                B && w && (e.shapeOverlapKeeper.set(shape.id, shape2.id), e.bodyOverlapKeeper.set(m.id, g.id)))
            }
          }
        }
      }
    }
    sphereSphere(t, n, e, i, o, r, a, c, l, h, d) {
      if (d) return e.distanceSquared(i) < (t.radius + n.radius) ** 2
      let contactEquation = this.createContactEquation(a, c, t, n, l, h)
      ;(i.vsub(e, contactEquation.ni),
        contactEquation.ni.normalize(),
        contactEquation.ri.copy(contactEquation.ni),
        contactEquation.rj.copy(contactEquation.ni),
        contactEquation.ri.scale(t.radius, contactEquation.ri),
        contactEquation.rj.scale(-n.radius, contactEquation.rj),
        contactEquation.ri.vadd(e, contactEquation.ri),
        contactEquation.ri.vsub(a.position, contactEquation.ri),
        contactEquation.rj.vadd(i, contactEquation.rj),
        contactEquation.rj.vsub(c.position, contactEquation.rj),
        this.result.push(contactEquation),
        this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
    }
    spherePlane(t, n, e, i, o, r, a, c, l, h, d) {
      let contactEquation = this.createContactEquation(a, c, t, n, l, h)
      if (
        (contactEquation.ni.set(0, 0, 1),
        r.vmult(contactEquation.ni, contactEquation.ni),
        contactEquation.ni.negate(contactEquation.ni),
        contactEquation.ni.normalize(),
        contactEquation.ni.scale(t.radius, contactEquation.ri),
        e.vsub(i, De),
        contactEquation.ni.scale(contactEquation.ni.dot(De), Gi),
        De.vsub(Gi, contactEquation.rj),
        -De.dot(contactEquation.ni) <= t.radius)
      ) {
        if (d) return !0
        let f = contactEquation.ri,
          m = contactEquation.rj
        ;(f.vadd(e, f),
          f.vsub(a.position, f),
          m.vadd(i, m),
          m.vsub(c.position, m),
          this.result.push(contactEquation),
          this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
      }
    }
    boxBox(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (t.convexPolyhedronRepresentation.material = t.material),
        (n.convexPolyhedronRepresentation.material = n.material),
        (t.convexPolyhedronRepresentation.collisionResponse = t.collisionResponse),
        (n.convexPolyhedronRepresentation.collisionResponse = n.collisionResponse),
        this.convexConvex(
          t.convexPolyhedronRepresentation,
          n.convexPolyhedronRepresentation,
          e,
          i,
          o,
          r,
          a,
          c,
          t,
          n,
          d,
        )
      )
    }
    sphereBox(t, n, e, i, o, r, a, c, l, h, d) {
      let v3pool = this.v3pool,
        f = Za
      ;(e.vsub(i, Ye), n.getSideNormals(f, r))
      let radius = t.radius,
        g = !1,
        y = Qa,
        w = Ja,
        v = tc,
        b = null,
        M = 0,
        z = 0,
        A = 0,
        x = null
      for (let index = 0, W = f.length; index !== W && g === !1; index++) {
        let q = Ua
        q.copy(f[index])
        let N = q.length()
        q.normalize()
        let G = Ye.dot(q)
        if (G < N + radius && G > 0) {
          let Y = Xa,
            L = $a
          ;(Y.copy(f[(index + 1) % 3]), L.copy(f[(index + 2) % 3]))
          let ut = Y.length(),
            vt = L.length()
          ;(Y.normalize(), L.normalize())
          let Kt = Ye.dot(Y),
            Ee = Ye.dot(L)
          if (Kt < ut && Kt > -ut && Ee < vt && Ee > -vt) {
            let dt = Math.abs(G - N - radius)
            if (
              (x === null || dt < x) &&
              ((x = dt), (z = Kt), (A = Ee), (b = N), y.copy(q), w.copy(Y), v.copy(L), M++, d)
            )
              return !0
          }
        }
      }
      if (M) {
        g = !0
        let contactEquation = this.createContactEquation(a, c, t, n, l, h)
        ;(y.scale(-radius, contactEquation.ri),
          contactEquation.ni.copy(y),
          contactEquation.ni.negate(contactEquation.ni),
          y.scale(b, y),
          w.scale(z, w),
          y.vadd(w, y),
          v.scale(A, v),
          y.vadd(v, contactEquation.rj),
          contactEquation.ri.vadd(e, contactEquation.ri),
          contactEquation.ri.vsub(a.position, contactEquation.ri),
          contactEquation.rj.vadd(i, contactEquation.rj),
          contactEquation.rj.vsub(c.position, contactEquation.rj),
          this.result.push(contactEquation),
          this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
      }
      let C = v3pool.get(),
        B = Ka
      for (let index2 = 0; index2 !== 2 && !g; index2++)
        for (let index3 = 0; index3 !== 2 && !g; index3++)
          for (let index4 = 0; index4 !== 2 && !g; index4++)
            if (
              (C.set(0, 0, 0),
              index2 ? C.vadd(f[0], C) : C.vsub(f[0], C),
              index3 ? C.vadd(f[1], C) : C.vsub(f[1], C),
              index4 ? C.vadd(f[2], C) : C.vsub(f[2], C),
              i.vadd(C, B),
              B.vsub(e, B),
              B.lengthSquared() < radius * radius)
            ) {
              if (d) return !0
              g = !0
              let contactEquation2 = this.createContactEquation(a, c, t, n, l, h)
              ;(contactEquation2.ri.copy(B),
                contactEquation2.ri.normalize(),
                contactEquation2.ni.copy(contactEquation2.ri),
                contactEquation2.ri.scale(radius, contactEquation2.ri),
                contactEquation2.rj.copy(C),
                contactEquation2.ri.vadd(e, contactEquation2.ri),
                contactEquation2.ri.vsub(a.position, contactEquation2.ri),
                contactEquation2.rj.vadd(i, contactEquation2.rj),
                contactEquation2.rj.vsub(c.position, contactEquation2.rj),
                this.result.push(contactEquation2),
                this.createFrictionEquationsFromContact(contactEquation2, this.frictionResult))
            }
      ;(v3pool.release(C), (C = null))
      let S = v3pool.get(),
        k = v3pool.get(),
        P = v3pool.get(),
        E = v3pool.get(),
        F = v3pool.get(),
        T = f.length
      for (let I = 0; I !== T && !g; I++)
        for (let W = 0; W !== T && !g; W++)
          if (I % 3 !== W % 3) {
            ;(f[W].cross(f[I], S), S.normalize(), f[I].vadd(f[W], k), P.copy(e), P.vsub(k, P), P.vsub(i, P))
            let q = P.dot(S)
            S.scale(q, E)
            let N = 0
            for (; N === I % 3 || N === W % 3;) N++
            ;(F.copy(e), F.vsub(E, F), F.vsub(k, F), F.vsub(i, F))
            let G = Math.abs(q),
              Y = F.length()
            if (G < f[N].length() && Y < radius) {
              if (d) return !0
              g = !0
              let contactEquation3 = this.createContactEquation(a, c, t, n, l, h)
              ;(k.vadd(E, contactEquation3.rj),
                contactEquation3.rj.copy(contactEquation3.rj),
                F.negate(contactEquation3.ni),
                contactEquation3.ni.normalize(),
                contactEquation3.ri.copy(contactEquation3.rj),
                contactEquation3.ri.vadd(i, contactEquation3.ri),
                contactEquation3.ri.vsub(e, contactEquation3.ri),
                contactEquation3.ri.normalize(),
                contactEquation3.ri.scale(radius, contactEquation3.ri),
                contactEquation3.ri.vadd(e, contactEquation3.ri),
                contactEquation3.ri.vsub(a.position, contactEquation3.ri),
                contactEquation3.rj.vadd(i, contactEquation3.rj),
                contactEquation3.rj.vsub(c.position, contactEquation3.rj),
                this.result.push(contactEquation3),
                this.createFrictionEquationsFromContact(contactEquation3, this.frictionResult))
            }
          }
      v3pool.release(S, k, P, E, F)
    }
    planeBox(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (n.convexPolyhedronRepresentation.material = n.material),
        (n.convexPolyhedronRepresentation.collisionResponse = n.collisionResponse),
        (n.convexPolyhedronRepresentation.id = n.id),
        this.planeConvex(t, n.convexPolyhedronRepresentation, e, i, o, r, a, c, t, n, d)
      )
    }
    convexConvex(t, n, e, i, o, r, a, c, l, h, d, u, f) {
      let m = mc
      if (
        !(e.distanceTo(i) > t.boundingSphereRadius + n.boundingSphereRadius) &&
        t.findSeparatingAxis(n, e, o, i, r, m, u, f)
      ) {
        let g = [],
          y = yc
        t.clipAgainstHull(e, o, n, i, r, m, -100, 100, g)
        let w = 0
        for (let index = 0; index !== g.length; index++) {
          if (d) return !0
          let contactEquation = this.createContactEquation(a, c, t, n, l, h),
            M = contactEquation.ri,
            z = contactEquation.rj
          ;(m.negate(contactEquation.ni),
            g[index].normal.negate(y),
            y.scale(g[index].depth, y),
            g[index].point.vadd(y, M),
            z.copy(g[index].point),
            M.vsub(e, M),
            z.vsub(i, z),
            M.vadd(e, M),
            M.vsub(a.position, M),
            z.vadd(i, z),
            z.vsub(c.position, z),
            this.result.push(contactEquation),
            w++,
            this.enableFrictionReduction || this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
        }
        this.enableFrictionReduction && w && this.createFrictionFromAverage(w)
      }
    }
    sphereConvex(t, n, e, i, o, r, a, c, l, h, d) {
      let v3pool = this.v3pool
      e.vsub(i, ec)
      let faceNormals = n.faceNormals,
        faces = n.faces,
        vertices = n.vertices,
        radius = t.radius,
        w = !1
      for (let index = 0; index !== vertices.length; index++) {
        let vertice = vertices[index],
          M = oc
        ;(r.vmult(vertice, M), i.vadd(M, M))
        let z = ic
        if ((M.vsub(e, z), z.lengthSquared() < radius * radius)) {
          if (d) return !0
          w = !0
          let contactEquation = this.createContactEquation(a, c, t, n, l, h)
          ;(contactEquation.ri.copy(z),
            contactEquation.ri.normalize(),
            contactEquation.ni.copy(contactEquation.ri),
            contactEquation.ri.scale(radius, contactEquation.ri),
            M.vsub(i, contactEquation.rj),
            contactEquation.ri.vadd(e, contactEquation.ri),
            contactEquation.ri.vsub(a.position, contactEquation.ri),
            contactEquation.rj.vadd(i, contactEquation.rj),
            contactEquation.rj.vsub(c.position, contactEquation.rj),
            this.result.push(contactEquation),
            this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
          return
        }
      }
      for (let index2 = 0, b = faces.length; index2 !== b && w === !1; index2++) {
        let faceNormal = faceNormals[index2],
          face = faces[index2],
          A = rc
        r.vmult(faceNormal, A)
        let x = ac
        ;(r.vmult(vertices[face[0]], x), x.vadd(i, x))
        let C = cc
        ;(A.scale(-radius, C), e.vadd(C, C))
        let B = lc
        C.vsub(x, B)
        let S = B.dot(A),
          k = hc
        if ((e.vsub(x, k), S < 0 && k.dot(A) > 0)) {
          let P = []
          for (let index3 = 0, F = face.length; index3 !== F; index3++) {
            let T = v3pool.get()
            ;(r.vmult(vertices[face[index3]], T), i.vadd(T, T), P.push(T))
          }
          if (Ya(P, A, e)) {
            if (d) return !0
            w = !0
            let contactEquation2 = this.createContactEquation(a, c, t, n, l, h)
            ;(A.scale(-radius, contactEquation2.ri), A.negate(contactEquation2.ni))
            let F = v3pool.get()
            A.scale(-S, F)
            let T = v3pool.get()
            ;(A.scale(-radius, T),
              e.vsub(i, contactEquation2.rj),
              contactEquation2.rj.vadd(T, contactEquation2.rj),
              contactEquation2.rj.vadd(F, contactEquation2.rj),
              contactEquation2.rj.vadd(i, contactEquation2.rj),
              contactEquation2.rj.vsub(c.position, contactEquation2.rj),
              contactEquation2.ri.vadd(e, contactEquation2.ri),
              contactEquation2.ri.vsub(a.position, contactEquation2.ri),
              v3pool.release(F),
              v3pool.release(T),
              this.result.push(contactEquation2),
              this.createFrictionEquationsFromContact(contactEquation2, this.frictionResult))
            for (let index4 = 0, W = P.length; index4 !== W; index4++) v3pool.release(P[index4])
            return
          } else
            for (let E = 0; E !== face.length; E++) {
              let F = v3pool.get(),
                T = v3pool.get()
              ;(r.vmult(vertices[face[(E + 1) % face.length]], F),
                r.vmult(vertices[face[(E + 2) % face.length]], T),
                i.vadd(F, F),
                i.vadd(T, T))
              let I = nc
              T.vsub(F, I)
              let W = sc
              I.unit(W)
              let q = v3pool.get(),
                N = v3pool.get()
              e.vsub(F, N)
              let G = N.dot(W)
              ;(W.scale(G, q), q.vadd(F, q))
              let Y = v3pool.get()
              if ((q.vsub(e, Y), G > 0 && G * G < I.lengthSquared() && Y.lengthSquared() < radius * radius)) {
                if (d) return !0
                let contactEquation3 = this.createContactEquation(a, c, t, n, l, h)
                ;(q.vsub(i, contactEquation3.rj),
                  q.vsub(e, contactEquation3.ni),
                  contactEquation3.ni.normalize(),
                  contactEquation3.ni.scale(radius, contactEquation3.ri),
                  contactEquation3.rj.vadd(i, contactEquation3.rj),
                  contactEquation3.rj.vsub(c.position, contactEquation3.rj),
                  contactEquation3.ri.vadd(e, contactEquation3.ri),
                  contactEquation3.ri.vsub(a.position, contactEquation3.ri),
                  this.result.push(contactEquation3),
                  this.createFrictionEquationsFromContact(contactEquation3, this.frictionResult))
                for (let ut = 0, vt = P.length; ut !== vt; ut++) v3pool.release(P[ut])
                ;(v3pool.release(F), v3pool.release(T), v3pool.release(q), v3pool.release(Y), v3pool.release(N))
                return
              }
              ;(v3pool.release(F), v3pool.release(T), v3pool.release(q), v3pool.release(Y), v3pool.release(N))
            }
          for (let E = 0, F = P.length; E !== F; E++) v3pool.release(P[E])
        }
      }
    }
    planeConvex(t, n, e, i, o, r, a, c, l, h, d) {
      let u = uc,
        f = dc
      ;(f.set(0, 0, 1), o.vmult(f, f))
      let m = 0,
        g = pc
      for (let index = 0; index !== n.vertices.length; index++)
        if ((u.copy(n.vertices[index]), r.vmult(u, u), i.vadd(u, u), u.vsub(e, g), f.dot(g) <= 0)) {
          if (d) return !0
          let contactEquation = this.createContactEquation(a, c, t, n, l, h),
            b = fc
          ;(f.scale(f.dot(g), b),
            u.vsub(b, b),
            b.vsub(e, contactEquation.ri),
            contactEquation.ni.copy(f),
            u.vsub(i, contactEquation.rj),
            contactEquation.ri.vadd(e, contactEquation.ri),
            contactEquation.ri.vsub(a.position, contactEquation.ri),
            contactEquation.rj.vadd(i, contactEquation.rj),
            contactEquation.rj.vsub(c.position, contactEquation.rj),
            this.result.push(contactEquation),
            m++,
            this.enableFrictionReduction || this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
        }
      this.enableFrictionReduction && m && this.createFrictionFromAverage(m)
    }
    boxConvex(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (t.convexPolyhedronRepresentation.material = t.material),
        (t.convexPolyhedronRepresentation.collisionResponse = t.collisionResponse),
        this.convexConvex(t.convexPolyhedronRepresentation, n, e, i, o, r, a, c, t, n, d)
      )
    }
    sphereHeightfield(t, n, e, i, o, r, a, c, l, h, d) {
      let data = n.data,
        radius = t.radius,
        elementSize = n.elementSize,
        g = Sc,
        position2 = Ec
      U.pointToLocalFrame(i, r, e, position2)
      let w = Math.floor((position2.x - radius) / elementSize) - 1,
        v = Math.ceil((position2.x + radius) / elementSize) + 1,
        b = Math.floor((position2.y - radius) / elementSize) - 1,
        M = Math.ceil((position2.y + radius) / elementSize) + 1
      if (v < 0 || M < 0 || w > data.length || b > data[0].length) return
      ;(w < 0 && (w = 0),
        v < 0 && (v = 0),
        b < 0 && (b = 0),
        M < 0 && (M = 0),
        w >= data.length && (w = data.length - 1),
        v >= data.length && (v = data.length - 1),
        M >= data[0].length && (M = data[0].length - 1),
        b >= data[0].length && (b = data[0].length - 1))
      let z = []
      n.getRectMinMax(w, b, v, M, z)
      let A = z[0],
        x = z[1]
      if (position2.z - radius > x || position2.z + radius < A) return
      let C = this.result
      for (let index = w; index < v; index++)
        for (let index2 = b; index2 < M; index2++) {
          let k = C.length,
            P = !1
          if (
            (n.getConvexTrianglePillar(index, index2, !1),
            U.pointToWorldFrame(i, r, n.pillarOffset, g),
            e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
              (P = this.sphereConvex(t, n.pillarConvex, e, g, o, r, a, c, t, n, d)),
            (d && P) ||
              (n.getConvexTrianglePillar(index, index2, !0),
              U.pointToWorldFrame(i, r, n.pillarOffset, g),
              e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
                (P = this.sphereConvex(t, n.pillarConvex, e, g, o, r, a, c, t, n, d)),
              d && P))
          )
            return !0
          if (C.length - k > 2) return
        }
    }
    boxHeightfield(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (t.convexPolyhedronRepresentation.material = t.material),
        (t.convexPolyhedronRepresentation.collisionResponse = t.collisionResponse),
        this.convexHeightfield(t.convexPolyhedronRepresentation, n, e, i, o, r, a, c, t, n, d)
      )
    }
    convexHeightfield(t, n, e, i, o, r, a, c, l, h, d) {
      let data = n.data,
        elementSize = n.elementSize,
        boundingSphereRadius = t.boundingSphereRadius,
        g = kc,
        y = Bc,
        position2 = Ac
      U.pointToLocalFrame(i, r, e, position2)
      let v = Math.floor((position2.x - boundingSphereRadius) / elementSize) - 1,
        b = Math.ceil((position2.x + boundingSphereRadius) / elementSize) + 1,
        M = Math.floor((position2.y - boundingSphereRadius) / elementSize) - 1,
        z = Math.ceil((position2.y + boundingSphereRadius) / elementSize) + 1
      if (b < 0 || z < 0 || v > data.length || M > data[0].length) return
      ;(v < 0 && (v = 0),
        b < 0 && (b = 0),
        M < 0 && (M = 0),
        z < 0 && (z = 0),
        v >= data.length && (v = data.length - 1),
        b >= data.length && (b = data.length - 1),
        z >= data[0].length && (z = data[0].length - 1),
        M >= data[0].length && (M = data[0].length - 1))
      let A = []
      n.getRectMinMax(v, M, b, z, A)
      let x = A[0],
        C = A[1]
      if (!(position2.z - boundingSphereRadius > C || position2.z + boundingSphereRadius < x))
        for (let index = v; index < b; index++)
          for (let index2 = M; index2 < z; index2++) {
            let k = !1
            if (
              (n.getConvexTrianglePillar(index, index2, !1),
              U.pointToWorldFrame(i, r, n.pillarOffset, g),
              e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
                (k = this.convexConvex(t, n.pillarConvex, e, g, o, r, a, c, null, null, d, y, null)),
              (d && k) ||
                (n.getConvexTrianglePillar(index, index2, !0),
                U.pointToWorldFrame(i, r, n.pillarOffset, g),
                e.distanceTo(g) < n.pillarConvex.boundingSphereRadius + t.boundingSphereRadius &&
                  (k = this.convexConvex(t, n.pillarConvex, e, g, o, r, a, c, null, null, d, y, null)),
                d && k))
            )
              return !0
          }
    }
    sphereParticle(t, n, e, i, o, r, a, c, l, h, d) {
      let u = xc
      if ((u.set(0, 0, 1), i.vsub(e, u), u.lengthSquared() <= t.radius * t.radius)) {
        if (d) return !0
        let contactEquation = this.createContactEquation(c, a, n, t, l, h)
        ;(u.normalize(),
          contactEquation.rj.copy(u),
          contactEquation.rj.scale(t.radius, contactEquation.rj),
          contactEquation.ni.copy(u),
          contactEquation.ni.negate(contactEquation.ni),
          contactEquation.ri.set(0, 0, 0),
          this.result.push(contactEquation),
          this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
      }
    }
    planeParticle(t, n, e, i, o, r, a, c, l, h, d) {
      let u = vc
      ;(u.set(0, 0, 1), a.quaternion.vmult(u, u))
      let f = gc
      if ((i.vsub(a.position, f), u.dot(f) <= 0)) {
        if (d) return !0
        let contactEquation = this.createContactEquation(c, a, n, t, l, h)
        ;(contactEquation.ni.copy(u), contactEquation.ni.negate(contactEquation.ni), contactEquation.ri.set(0, 0, 0))
        let y = wc
        ;(u.scale(u.dot(i), y),
          i.vsub(y, y),
          contactEquation.rj.copy(y),
          this.result.push(contactEquation),
          this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
      }
    }
    boxParticle(t, n, e, i, o, r, a, c, l, h, d) {
      return (
        (t.convexPolyhedronRepresentation.material = t.material),
        (t.convexPolyhedronRepresentation.collisionResponse = t.collisionResponse),
        this.convexParticle(t.convexPolyhedronRepresentation, n, e, i, o, r, a, c, t, n, d)
      )
    }
    convexParticle(t, n, e, i, o, r, a, c, l, h, d) {
      let u = -1,
        f = Mc,
        m = zc,
        g = null,
        y = bc
      if ((y.copy(i), y.vsub(e, y), o.conjugate(Di), Di.vmult(y, y), t.pointIsInside(y))) {
        ;(t.worldVerticesNeedsUpdate && t.computeWorldVertices(e, o),
          t.worldFaceNormalsNeedsUpdate && t.computeWorldFaceNormals(o))
        for (let index = 0, v = t.faces.length; index !== v; index++) {
          let b = [t.worldVertices[t.faces[index][0]]],
            worldFaceNormal = t.worldFaceNormals[index]
          i.vsub(b[0], Yi)
          let z = -worldFaceNormal.dot(Yi)
          if (g === null || Math.abs(z) < Math.abs(g)) {
            if (d) return !0
            ;((g = z), (u = index), f.copy(worldFaceNormal))
          }
        }
        if (u !== -1) {
          let contactEquation = this.createContactEquation(c, a, n, t, l, h)
          ;(f.scale(g, m), m.vadd(i, m), m.vsub(e, m), contactEquation.rj.copy(m), f.negate(contactEquation.ni), contactEquation.ri.set(0, 0, 0))
          let v = contactEquation.ri,
            b = contactEquation.rj
          ;(v.vadd(i, v),
            v.vsub(c.position, v),
            b.vadd(e, b),
            b.vsub(a.position, b),
            this.result.push(contactEquation),
            this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
        } else console.warn('Point found inside convex, but did not find penetrating face!')
      }
    }
    heightfieldCylinder(t, n, e, i, o, r, a, c, l, h, d) {
      return this.convexHeightfield(n, t, i, e, r, o, c, a, l, h, d)
    }
    particleCylinder(t, n, e, i, o, r, a, c, l, h, d) {
      return this.convexParticle(n, t, i, e, r, o, c, a, l, h, d)
    }
    sphereTrimesh(t, n, e, i, o, r, a, c, l, h, d) {
      let u = Ta,
        f = Pa,
        m = _a,
        g = Ra,
        position2 = Na,
        vector = qa,
        v = ja,
        b = Fa,
        M = Ca,
        z = Oa
      U.pointToLocalFrame(i, r, e, position2)
      let radius = t.radius
      ;(v.lowerBound.set(position2.x - radius, position2.y - radius, position2.z - radius),
        v.upperBound.set(position2.x + radius, position2.y + radius, position2.z + radius),
        n.getTrianglesInAABB(v, z))
      let x = Ia,
        C = t.radius * t.radius
      for (let index = 0; index < z.length; index++)
        for (let index2 = 0; index2 < 3; index2++)
          if ((n.getVertex(n.indices[z[index] * 3 + index2], x), x.vsub(position2, M), M.lengthSquared() <= C)) {
            if ((b.copy(x), U.pointToWorldFrame(i, r, b, x), x.vsub(e, M), d)) return !0
            let contactEquation = this.createContactEquation(a, c, t, n, l, h)
            ;(contactEquation.ni.copy(M),
              contactEquation.ni.normalize(),
              contactEquation.ri.copy(contactEquation.ni),
              contactEquation.ri.scale(t.radius, contactEquation.ri),
              contactEquation.ri.vadd(e, contactEquation.ri),
              contactEquation.ri.vsub(a.position, contactEquation.ri),
              contactEquation.rj.copy(x),
              contactEquation.rj.vsub(c.position, contactEquation.rj),
              this.result.push(contactEquation),
              this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
          }
      for (let index3 = 0; index3 < z.length; index3++)
        for (let index4 = 0; index4 < 3; index4++) {
          ;(n.getVertex(n.indices[z[index3] * 3 + index4], u),
            n.getVertex(n.indices[z[index3] * 3 + ((index4 + 1) % 3)], f),
            f.vsub(u, m),
            position2.vsub(f, vector))
          let T = vector.dot(m)
          position2.vsub(u, vector)
          let I = vector.dot(m)
          if (
            I > 0 &&
            T < 0 &&
            (position2.vsub(u, vector),
            g.copy(m),
            g.normalize(),
            (I = vector.dot(g)),
            g.scale(I, vector),
            vector.vadd(u, vector),
            vector.distanceTo(position2) < t.radius)
          ) {
            if (d) return !0
            let contactEquation2 = this.createContactEquation(a, c, t, n, l, h)
            ;(vector.vsub(position2, contactEquation2.ni),
              contactEquation2.ni.normalize(),
              contactEquation2.ni.scale(t.radius, contactEquation2.ri),
              contactEquation2.ri.vadd(e, contactEquation2.ri),
              contactEquation2.ri.vsub(a.position, contactEquation2.ri),
              U.pointToWorldFrame(i, r, vector, vector),
              vector.vsub(c.position, contactEquation2.rj),
              U.vectorToWorldFrame(r, contactEquation2.ni, contactEquation2.ni),
              U.vectorToWorldFrame(r, contactEquation2.ri, contactEquation2.ri),
              this.result.push(contactEquation2),
              this.createFrictionEquationsFromContact(contactEquation2, this.frictionResult))
          }
        }
      let B = La,
        S = Wa,
        k = Va,
        P = Sa
      for (let E = 0, F = z.length; E !== F; E++) {
        ;(n.getTriangleVertices(z[E], B, S, k), n.getNormal(z[E], P), position2.vsub(B, vector))
        let T = vector.dot(P)
        if (
          (P.scale(T, vector), position2.vsub(vector, vector), (T = vector.distanceTo(position2)), yt.pointInTriangle(vector, B, S, k) && T < t.radius)
        ) {
          if (d) return !0
          let contactEquation3 = this.createContactEquation(a, c, t, n, l, h)
          ;(vector.vsub(position2, contactEquation3.ni),
            contactEquation3.ni.normalize(),
            contactEquation3.ni.scale(t.radius, contactEquation3.ri),
            contactEquation3.ri.vadd(e, contactEquation3.ri),
            contactEquation3.ri.vsub(a.position, contactEquation3.ri),
            U.pointToWorldFrame(i, r, vector, vector),
            vector.vsub(c.position, contactEquation3.rj),
            U.vectorToWorldFrame(r, contactEquation3.ni, contactEquation3.ni),
            U.vectorToWorldFrame(r, contactEquation3.ri, contactEquation3.ri),
            this.result.push(contactEquation3),
            this.createFrictionEquationsFromContact(contactEquation3, this.frictionResult))
        }
      }
      z.length = 0
    }
    planeTrimesh(t, n, e, i, o, r, a, c, l, h, d) {
      let u = new p(),
        f = ka
      ;(f.set(0, 0, 1), o.vmult(f, f))
      for (let index = 0; index < n.vertices.length / 3; index++) {
        n.getVertex(index, u)
        let g = new p()
        ;(g.copy(u), U.pointToWorldFrame(i, r, g, u))
        let y = Ba
        if ((u.vsub(e, y), f.dot(y) <= 0)) {
          if (d) return !0
          let contactEquation = this.createContactEquation(a, c, t, n, l, h)
          contactEquation.ni.copy(f)
          let b = Ea
          ;(f.scale(y.dot(f), b),
            u.vsub(b, b),
            contactEquation.ri.copy(b),
            contactEquation.ri.vsub(a.position, contactEquation.ri),
            contactEquation.rj.copy(u),
            contactEquation.rj.vsub(c.position, contactEquation.rj),
            this.result.push(contactEquation),
            this.createFrictionEquationsFromContact(contactEquation, this.frictionResult))
        }
      }
    }
  },
  Dt = new p(),
  re = new p(),
  ae = new p(),
  ba = new p(),
  Ma = new p(),
  za = new PhysicsQuaternion(),
  Aa = new PhysicsQuaternion(),
  ka = new p(),
  Ba = new p(),
  Ea = new p(),
  Sa = new p(),
  Ca = new p()
new p()
var Ia = new p(),
  Fa = new p(),
  Ta = new p(),
  Pa = new p(),
  _a = new p(),
  Ra = new p(),
  Na = new p(),
  qa = new p(),
  La = new p(),
  Wa = new p(),
  Va = new p(),
  ja = new ft(),
  Oa = [],
  De = new p(),
  Gi = new p(),
  Ha = new p(),
  Ga = new p(),
  Da = new p()
function Ya(s, t, n) {
  let e = null,
    i = s.length
  for (let index = 0; index !== i; index++) {
    let r = s[index],
      a = Ha
    s[(index + 1) % i].vsub(r, a)
    let c = Ga
    a.cross(t, c)
    let l = Da
    n.vsub(r, l)
    let h = c.dot(l)
    if (e === null || (h > 0 && e === !0) || (h <= 0 && e === !1)) {
      e === null && (e = h > 0)
      continue
    } else return !1
  }
  return !0
}
var Ye = new p(),
  Ua = new p(),
  Xa = new p(),
  $a = new p(),
  Za = [new p(), new p(), new p(), new p(), new p(), new p()],
  Ka = new p(),
  Qa = new p(),
  Ja = new p(),
  tc = new p(),
  ec = new p(),
  nc = new p(),
  sc = new p(),
  ic = new p(),
  oc = new p(),
  rc = new p(),
  ac = new p(),
  cc = new p(),
  lc = new p(),
  hc = new p()
new p()
new p()
var uc = new p(),
  dc = new p(),
  pc = new p(),
  fc = new p(),
  mc = new p(),
  yc = new p(),
  vc = new p(),
  gc = new p(),
  wc = new p(),
  xc = new p(),
  Di = new PhysicsQuaternion(),
  bc = new p()
new p()
var Mc = new p(),
  Yi = new p(),
  zc = new p(),
  Ac = new p(),
  kc = new p(),
  Bc = [0],
  Ec = new p(),
  Sc = new p(),
  rn = class {
    constructor() {
      ;((this.current = []), (this.previous = []))
    }
    getKey(t, n) {
      if (n < t) {
        let e = n
        ;((n = t), (t = e))
      }
      return (t << 16) | n
    }
    set(t, n) {
      let key = this.getKey(t, n),
        i = this.current,
        o = 0
      for (; key > i[o];) o++
      if (key !== i[o]) {
        for (let index = i.length - 1; index >= o; index--) i[index + 1] = i[index]
        i[o] = key
      }
    }
    tick() {
      let previous = this.current
      ;((this.current = this.previous), (this.previous = previous), (this.current.length = 0))
    }
    getDiff(t, n) {
      let e = this.current,
        previous = this.previous,
        o = e.length,
        r = previous.length,
        a = 0
      for (let index = 0; index < o; index++) {
        let l = !1,
          h = e[index]
        for (; h > previous[a];) a++
        ;((l = h === previous[a]), l || Ui(t, h))
      }
      a = 0
      for (let index2 = 0; index2 < r; index2++) {
        let l = !1,
          previou = previous[index2]
        for (; previou > e[a];) a++
        ;((l = e[a] === previou), l || Ui(n, previou))
      }
    }
  }
function Ui(s, t) {
  s.push((t & 4294901760) >> 16, t & 65535)
}
var _n = (s, t) => (s < t ? `${s}-${t}` : `${t}-${s}`),
  Yn = class {
    constructor() {
      this.data = {
        keys: [],
      }
    }
    get(t, n) {
      let e = _n(t, n)
      return this.data[e]
    }
    set(t, n, e) {
      let i = _n(t, n)
      ;(this.get(t, n) || this.data.keys.push(i), (this.data[i] = e))
    }
    delete(t, n) {
      let e = _n(t, n),
        i = this.data.keys.indexOf(e)
      ;(i !== -1 && this.data.keys.splice(i, 1), delete this.data[e])
    }
    reset() {
      let data = this.data,
        n = data.keys
      for (; n.length > 0;) {
        let e = n.pop()
        delete data[e]
      }
    }
  },
  /** @type {typeof import('cannon-es').World} */ PhysicsWorld = class extends Xe {
    constructor(t) {
      ;(t === void 0 && (t = {}),
        super(),
        (this.dt = -1),
        (this.allowSleep = !!t.allowSleep),
        (this.contacts = []),
        (this.frictionEquations = []),
        (this.quatNormalizeSkip = t.quatNormalizeSkip !== void 0 ? t.quatNormalizeSkip : 0),
        (this.quatNormalizeFast = t.quatNormalizeFast !== void 0 ? t.quatNormalizeFast : !1),
        (this.time = 0),
        (this.stepnumber = 0),
        (this.default_dt = 1 / 60),
        (this.nextId = 0),
        (this.gravity = new p()),
        t.gravity && this.gravity.copy(t.gravity),
        t.frictionGravity && ((this.frictionGravity = new p()), this.frictionGravity.copy(t.frictionGravity)),
        (this.broadphase = t.broadphase !== void 0 ? t.broadphase : new NaiveBroadphase()),
        (this.bodies = []),
        (this.hasActiveBodies = !1),
        (this.solver = t.solver !== void 0 ? t.solver : new GSSolver()),
        (this.constraints = []),
        (this.narrowphase = new Dn(this)),
        (this.collisionMatrix = new ArrayCollisionMatrix()),
        (this.collisionMatrixPrevious = new ArrayCollisionMatrix()),
        (this.bodyOverlapKeeper = new rn()),
        (this.shapeOverlapKeeper = new rn()),
        (this.contactmaterials = []),
        (this.contactMaterialTable = new Yn()),
        (this.defaultMaterial = new nn('default')),
        (this.defaultContactMaterial = new ContactMaterial(this.defaultMaterial, this.defaultMaterial, {
          friction: 0.3,
          restitution: 0,
        })),
        (this.doProfiling = !1),
        (this.profile = {
          solve: 0,
          makeContactConstraints: 0,
          broadphase: 0,
          integrate: 0,
          narrowphase: 0,
        }),
        (this.accumulator = 0),
        (this.subsystems = []),
        (this.addBodyEvent = {
          type: 'addBody',
          body: null,
        }),
        (this.removeBodyEvent = {
          type: 'removeBody',
          body: null,
        }),
        (this.idToBodyMap = {}),
        this.broadphase.setWorld(this))
    }
    getContactMaterial(t, n) {
      return this.contactMaterialTable.get(t.id, n.id)
    }
    collisionMatrixTick() {
      let collisionMatrixPrevious = this.collisionMatrixPrevious
      ;((this.collisionMatrixPrevious = this.collisionMatrix),
        (this.collisionMatrix = collisionMatrixPrevious),
        this.collisionMatrix.reset(),
        this.bodyOverlapKeeper.tick(),
        this.shapeOverlapKeeper.tick())
    }
    addConstraint(t) {
      this.constraints.push(t)
    }
    removeConstraint(t) {
      let n = this.constraints.indexOf(t)
      n !== -1 && this.constraints.splice(n, 1)
    }
    rayTest(t, n, e) {
      e instanceof RaycastResult
        ? this.raycastClosest(
            t,
            n,
            {
              skipBackfaces: !0,
            },
            e,
          )
        : this.raycastAll(
            t,
            n,
            {
              skipBackfaces: !0,
            },
            e,
          )
    }
    raycastAll(t, n, e, callback) {
      return (
        e === void 0 && (e = {}),
        (e.mode = yt.ALL),
        (e.from = t),
        (e.to = n),
        (e.callback = callback),
        Rn.intersectWorld(this, e)
      )
    }
    raycastAny(t, n, e, i) {
      return (
        e === void 0 && (e = {}),
        (e.mode = yt.ANY),
        (e.from = t),
        (e.to = n),
        (e.result = i),
        Rn.intersectWorld(this, e)
      )
    }
    raycastClosest(t, n, e, i) {
      return (
        e === void 0 && (e = {}),
        (e.mode = yt.CLOSEST),
        (e.from = t),
        (e.to = n),
        (e.result = i),
        Rn.intersectWorld(this, e)
      )
    }
    addBody(body) {
      this.bodies.includes(body) ||
        ((body.index = this.bodies.length),
        this.bodies.push(body),
        (body.world = this),
        body.initPosition.copy(body.position),
        body.initVelocity.copy(body.velocity),
        (body.timeLastSleepy = this.time),
        body instanceof H &&
          (body.initAngularVelocity.copy(body.angularVelocity), body.initQuaternion.copy(body.quaternion)),
        this.collisionMatrix.setNumObjects(this.bodies.length),
        (this.addBodyEvent.body = body),
        (this.idToBodyMap[body.id] = body),
        this.dispatchEvent(this.addBodyEvent))
    }
    removeBody(body) {
      body.world = null
      let n = this.bodies.length - 1,
        bodies = this.bodies,
        i = bodies.indexOf(body)
      if (i !== -1) {
        bodies.splice(i, 1)
        for (let index = 0; index !== bodies.length; index++) bodies[index].index = index
        ;(this.collisionMatrix.setNumObjects(n),
          (this.removeBodyEvent.body = body),
          delete this.idToBodyMap[body.id],
          this.dispatchEvent(this.removeBodyEvent))
      }
    }
    getBodyById(t) {
      return this.idToBodyMap[t]
    }
    getShapeById(t) {
      let bodies = this.bodies
      for (let index = 0; index < bodies.length; index++) {
        let shapes = bodies[index].shapes
        for (let index2 = 0; index2 < shapes.length; index2++) {
          let shape = shapes[index2]
          if (shape.id === t) return shape
        }
      }
      return null
    }
    addContactMaterial(t) {
      ;(this.contactmaterials.push(t), this.contactMaterialTable.set(t.materials[0].id, t.materials[1].id, t))
    }
    removeContactMaterial(t) {
      let n = this.contactmaterials.indexOf(t)
      n !== -1 &&
        (this.contactmaterials.splice(n, 1),
        this.contactMaterialTable.delete(t.materials[0].id, t.materials[1].id))
    }
    fixedStep(t, n) {
      ;(t === void 0 && (t = 1 / 60), n === void 0 && (n = 10))
      let lastCallTime = nt.now() / 1e3
      if (!this.lastCallTime) this.step(t, void 0, n)
      else {
        let i = lastCallTime - this.lastCallTime
        this.step(t, i, n)
      }
      this.lastCallTime = lastCallTime
    }
    step(delta, n, e) {
      if ((e === void 0 && (e = 10), n === void 0)) (this.internalStep(delta), (this.time += delta))
      else {
        this.accumulator += n
        let i = nt.now(),
          o = 0
        for (
          ;
          this.accumulator >= delta &&
          o < e &&
          (this.internalStep(delta), (this.accumulator -= delta), o++, !(nt.now() - i > delta * 1e3));
        );
        this.accumulator = this.accumulator % delta
        let to2 = this.accumulator / delta
        for (let index = 0; index !== this.bodies.length; index++) {
          let body = this.bodies[index]
          ;(body.previousPosition.lerp(body.position, to2, body.interpolatedPosition),
            body.previousQuaternion.slerp(body.quaternion, to2, body.interpolatedQuaternion),
            body.previousQuaternion.normalize())
        }
        this.time += n
      }
    }
    internalStep(t) {
      this.dt = t
      let contacts = this.contacts,
        e = Pc,
        i = _c,
        o = this.bodies.length,
        bodies = this.bodies,
        solver = this.solver,
        gravity = this.gravity,
        doProfiling = this.doProfiling,
        profile = this.profile,
        DYNAMIC = H.DYNAMIC,
        u = -1 / 0,
        constraints = this.constraints,
        m = Tc
      gravity.length()
      let g = gravity.x,
        y = gravity.y,
        w = gravity.z,
        v = 0
      for (doProfiling && (u = nt.now()), v = 0; v !== o; v++) {
        let body = bodies[v]
        if (body.type === DYNAMIC) {
          let force = body.force,
            mass = body.mass
          ;((force.x += mass * g), (force.y += mass * y), (force.z += mass * w))
        }
      }
      for (let index = 0, F = this.subsystems.length; index !== F; index++) this.subsystems[index].update()
      ;(doProfiling && (u = nt.now()),
        (e.length = 0),
        (i.length = 0),
        this.broadphase.collisionPairs(this, e, i),
        doProfiling && (profile.broadphase = nt.now() - u))
      let b = constraints.length
      for (v = 0; v !== b; v++) {
        let constraint = constraints[v]
        if (!constraint.collideConnected)
          for (let F = e.length - 1; F >= 0; F -= 1)
            ((constraint.bodyA === e[F] && constraint.bodyB === i[F]) || (constraint.bodyB === e[F] && constraint.bodyA === i[F])) &&
              (e.splice(F, 1), i.splice(F, 1))
      }
      ;(this.collisionMatrixTick(), doProfiling && (u = nt.now()))
      let M = Fc,
        z = contacts.length
      for (v = 0; v !== z; v++) M.push(contacts[v])
      contacts.length = 0
      let A = this.frictionEquations.length
      for (v = 0; v !== A; v++) m.push(this.frictionEquations[v])
      for (
        this.frictionEquations.length = 0,
          this.narrowphase.getContacts(e, i, this, contacts, M, this.frictionEquations, m),
          doProfiling && (profile.narrowphase = nt.now() - u),
          doProfiling && (u = nt.now()),
          v = 0;
        v < this.frictionEquations.length;
        v++
      )
        solver.addEquation(this.frictionEquations[v])
      let x = contacts.length
      for (let index2 = 0; index2 !== x; index2++) {
        let contact = contacts[index2],
          body2 = contact.bi,
          body3 = contact.bj,
          W = contact.si,
          q = contact.sj,
          N
        if (
          (body2.material && body3.material
            ? (N = this.getContactMaterial(body2.material, body3.material) || this.defaultContactMaterial)
            : (N = this.defaultContactMaterial),
          N.friction,
          body2.material &&
            body3.material &&
            (body2.material.friction >= 0 &&
              body3.material.friction >= 0 &&
              body2.material.friction * body3.material.friction,
            body2.material.restitution >= 0 &&
              body3.material.restitution >= 0 &&
              (contact.restitution = body2.material.restitution * body3.material.restitution)),
          solver.addEquation(contact),
          body2.allowSleep &&
            body2.type === H.DYNAMIC &&
            body2.sleepState === H.SLEEPING &&
            body3.sleepState === H.AWAKE &&
            body3.type !== H.STATIC)
        ) {
          let G = body3.velocity.lengthSquared() + body3.angularVelocity.lengthSquared(),
            Y = body3.sleepSpeedLimit ** 2
          G >= Y * 2 && (body2.wakeUpAfterNarrowphase = !0)
        }
        if (
          body3.allowSleep &&
          body3.type === H.DYNAMIC &&
          body3.sleepState === H.SLEEPING &&
          body2.sleepState === H.AWAKE &&
          body2.type !== H.STATIC
        ) {
          let G = body2.velocity.lengthSquared() + body2.angularVelocity.lengthSquared(),
            Y = body2.sleepSpeedLimit ** 2
          G >= Y * 2 && (body3.wakeUpAfterNarrowphase = !0)
        }
        ;(this.collisionMatrix.set(body2, body3, !0),
          this.collisionMatrixPrevious.get(body2, body3) ||
            ((we.body = body3), (we.contact = contact), body2.dispatchEvent(we), (we.body = body2), body3.dispatchEvent(we)),
          this.bodyOverlapKeeper.set(body2.id, body3.id),
          this.shapeOverlapKeeper.set(W.id, q.id))
      }
      for (
        this.emitContactEvents(), doProfiling && ((profile.makeContactConstraints = nt.now() - u), (u = nt.now())), v = 0;
        v !== o;
        v++
      ) {
        let body4 = bodies[v]
        body4.wakeUpAfterNarrowphase && (body4.wakeUp(), (body4.wakeUpAfterNarrowphase = !1))
      }
      for (b = constraints.length, v = 0; v !== b; v++) {
        let constraint2 = constraints[v]
        constraint2.update()
        for (let index3 = 0, T = constraint2.equations.length; index3 !== T; index3++) {
          let equation = constraint2.equations[index3]
          solver.addEquation(equation)
        }
      }
      ;(solver.solve(t, this), doProfiling && (profile.solve = nt.now() - u), solver.removeAllEquations())
      let pow = Math.pow
      for (v = 0; v !== o; v++) {
        let E = bodies[v]
        if (E.type & DYNAMIC) {
          let F = pow(1 - E.linearDamping, t),
            velocity = E.velocity
          velocity.scale(F, velocity)
          let angularVelocity = E.angularVelocity
          if (angularVelocity) {
            let W = pow(1 - E.angularDamping, t)
            angularVelocity.scale(W, angularVelocity)
          }
        }
      }
      ;(this.dispatchEvent(Ic), doProfiling && (u = nt.now()))
      let S = this.stepnumber % (this.quatNormalizeSkip + 1) === 0,
        quatNormalizeFast = this.quatNormalizeFast
      for (v = 0; v !== o; v++) bodies[v].integrate(t, S, quatNormalizeFast)
      ;(this.clearForces(),
        (this.broadphase.dirty = !0),
        doProfiling && (profile.integrate = nt.now() - u),
        (this.stepnumber += 1),
        this.dispatchEvent(Cc))
      let hasActiveBodies = !0
      if (this.allowSleep)
        for (hasActiveBodies = !1, v = 0; v !== o; v++) {
          let E = bodies[v]
          ;(E.sleepTick(this.time), E.sleepState !== H.SLEEPING && (hasActiveBodies = !0))
        }
      this.hasActiveBodies = hasActiveBodies
    }
    emitContactEvents() {
      let t = this.hasAnyEventListener('beginContact'),
        n = this.hasAnyEventListener('endContact')
      if (((t || n) && this.bodyOverlapKeeper.getDiff(Et, St), t)) {
        for (let o = 0, r = Et.length; o < r; o += 2)
          ((xe.bodyA = this.getBodyById(Et[o])),
            (xe.bodyB = this.getBodyById(Et[o + 1])),
            this.dispatchEvent(xe))
        xe.bodyA = xe.bodyB = null
      }
      if (n) {
        for (let o = 0, r = St.length; o < r; o += 2)
          ((be.bodyA = this.getBodyById(St[o])),
            (be.bodyB = this.getBodyById(St[o + 1])),
            this.dispatchEvent(be))
        be.bodyA = be.bodyB = null
      }
      Et.length = St.length = 0
      let e = this.hasAnyEventListener('beginShapeContact'),
        i = this.hasAnyEventListener('endShapeContact')
      if (((e || i) && this.shapeOverlapKeeper.getDiff(Et, St), e)) {
        for (let o = 0, r = Et.length; o < r; o += 2) {
          let shapeById = this.getShapeById(Et[o]),
            shapeById2 = this.getShapeById(Et[o + 1])
          ;((Ct.shapeA = shapeById),
            (Ct.shapeB = shapeById2),
            shapeById && (Ct.bodyA = shapeById.body),
            shapeById2 && (Ct.bodyB = shapeById2.body),
            this.dispatchEvent(Ct))
        }
        Ct.bodyA = Ct.bodyB = Ct.shapeA = Ct.shapeB = null
      }
      if (i) {
        for (let o = 0, r = St.length; o < r; o += 2) {
          let shapeById3 = this.getShapeById(St[o]),
            shapeById4 = this.getShapeById(St[o + 1])
          ;((It.shapeA = shapeById3),
            (It.shapeB = shapeById4),
            shapeById3 && (It.bodyA = shapeById3.body),
            shapeById4 && (It.bodyB = shapeById4.body),
            this.dispatchEvent(It))
        }
        It.bodyA = It.bodyB = It.shapeA = It.shapeB = null
      }
    }
    clearForces() {
      let bodies = this.bodies,
        n = bodies.length
      for (let index = 0; index !== n; index++) {
        let body = bodies[index]
        ;(body.force, body.torque, body.force.set(0, 0, 0), body.torque.set(0, 0, 0))
      }
    }
  }
new ft()
var Rn = new yt(),
  nt = globalThis.performance || {}
if (!nt.now) {
  let s = Date.now()
  ;(nt.timing && nt.timing.navigationStart && (s = nt.timing.navigationStart),
    (nt.now = () => Date.now() - s))
}
new p()
var Cc = {
    type: 'postStep',
  },
  Ic = {
    type: 'preStep',
  },
  we = {
    type: H.COLLIDE_EVENT_NAME,
    body: null,
    contact: null,
  },
  Fc = [],
  Tc = [],
  Pc = [],
  _c = [],
  Et = [],
  St = [],
  xe = {
    type: 'beginContact',
    bodyA: null,
    bodyB: null,
  },
  be = {
    type: 'endContact',
    bodyA: null,
    bodyB: null,
  },
  Ct = {
    type: 'beginShapeContact',
    bodyA: null,
    bodyB: null,
    shapeA: null,
    shapeB: null,
  },
  It = {
    type: 'endShapeContact',
    bodyA: null,
    bodyB: null,
    shapeA: null,
    shapeB: null,
  }
var j = (s = 0, t = 0, n = 0) => new p(s, t, n),
  xt = j(1),
  Ft = j(0, 1),
  cn = j(0, 0, 1),
  axisRotation = /** @param {import('cannon-es').Vec3} s @param {number} t */ (s, t) => new PhysicsQuaternion().setFromAxisAngle(s, t),
  collisionFilterGroup = 1,
  Lt = 2,
  Xt = 4,
  he = 8,
  physicsSubstep = 1 / 240,
  LimitedHinge = class extends HingeConstraint {
    /**
     * @param {import('cannon-es').Body} t
     * @param {import('cannon-es').Body} n
     * @param {{pivotA: import('cannon-es').Vec3, pivotB: import('cannon-es').Vec3, collideConnected: boolean}} e
     * @param {number} i
     */
    constructor(t, n, e, i) {
      ;(super(t, n, {
        ...e,
        axisA: xt,
        axisB: xt,
      }),
        (this.stop = new RotationalEquation(t, n, {
          maxAngle: Math.abs(i),
        })),
        (this.stop.maxForce = 0),
        (this.center = axisRotation(xt, i).vmult(Ft)),
        this.equations.push(this.stop))
    }
    update() {
      ;(super.update(),
        this.bodyA.vectorToWorldFrame(this.center, this.stop.axisA),
        this.bodyB.vectorToWorldFrame(Ft, this.stop.axisB))
    }
  }

export { PhysicsWorld, j, xt, Ft, cn, axisRotation, collisionFilterGroup, Lt, Xt, he, physicsSubstep, LimitedHinge }
