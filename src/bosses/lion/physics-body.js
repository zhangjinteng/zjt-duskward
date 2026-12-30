/** @import * as C from 'cannon-es' */
/** @import {LocalConstructor, PublicRay} from './physics-contracts.ts' */
// 刚体睡眠、形状、惯性和空间查询。
import { PhysicsMatrix3, p, ft, Xe, PhysicsQuaternion, PhysicsShape } from './physics-math.js'

var /** @type {typeof import('cannon-es').Transform} */ U = class s {
    /** @param {ConstructorParameters<typeof C.Transform>[0]} [t] */
    constructor(t) {
      ;(t === void 0 && (t = {}),
        (this.position = new p()),
        (this.quaternion = new PhysicsQuaternion()),
        t.position && this.position.copy(t.position),
        t.quaternion && this.quaternion.copy(t.quaternion))
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    pointToLocal(t, n) {
      return s.pointToLocalFrame(this.position, this.quaternion, t, n)
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    pointToWorld(t, n) {
      return s.pointToWorldFrame(this.position, this.quaternion, t, n)
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    vectorToWorldFrame(t, n) {
      return (n === void 0 && (n = new p()), this.quaternion.vmult(t, n), n)
    }
    /** @param {C.Vec3} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Vec3} [i] */
    static pointToLocalFrame(t, n, e, i) {
      return (i === void 0 && (i = new p()), e.vsub(t, i), n.conjugate(Ni), Ni.vmult(i, i), i)
    }
    /** @param {C.Vec3} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Vec3} [i] */
    static pointToWorldFrame(t, n, e, i) {
      return (i === void 0 && (i = new p()), n.vmult(e, i), i.vadd(t, i), i)
    }
    /** @param {C.Quaternion} t @param {C.Vec3} n @param {C.Vec3} [e] */
    static vectorToWorldFrame(t, n, e) {
      return (e === void 0 && (e = new p()), t.vmult(n, e), e)
    }
    /** @param {C.Vec3} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Vec3} [i] */
    static vectorToLocalFrame(t, n, e, i) {
      return (i === void 0 && (i = new p()), (n.w *= -1), n.vmult(e, i), (n.w *= -1), i)
    }
  },
  Ni = new PhysicsQuaternion(),
  Nn = class s extends PhysicsShape {
    /** @param {ConstructorParameters<typeof C.ConvexPolyhedron>[0]} [t] */
    constructor(t) {
      t === void 0 && (t = {})
      let { vertices = [], faces = [], normals = [], axes, boundingSphereRadius } = t
      ;(super({
        type: PhysicsShape.types.CONVEXPOLYHEDRON,
      }),
        (this.vertices = vertices),
        (this.faces = faces),
        (this.faceNormals = normals),
        this.faceNormals.length === 0 && this.computeNormals(),
        boundingSphereRadius ? (this.boundingSphereRadius = boundingSphereRadius) : this.updateBoundingSphereRadius(),
        (this.worldVertices = /** @type {C.Vec3[]} */ ([])),
        (this.worldVerticesNeedsUpdate = !0),
        (this.worldFaceNormals = /** @type {C.Vec3[]} */ ([])),
        (this.worldFaceNormalsNeedsUpdate = !0),
        (this.uniqueAxes = axes ? axes.slice() : null),
        (this.uniqueEdges = /** @type {C.Vec3[]} */ ([])),
        this.computeEdges())
    }
    computeEdges() {
      let faces = this.faces,
        vertices = this.vertices,
        uniqueEdges = this.uniqueEdges
      uniqueEdges.length = 0
      let i = new p()
      for (let index = 0; index !== faces.length; index++) {
        let face = faces[index],
          a = face.length
        for (let index2 = 0; index2 !== a; index2++) {
          let l = (index2 + 1) % a
          ;(vertices[face[index2]].vsub(vertices[face[l]], i), i.normalize())
          let h = !1
          for (let index3 = 0; index3 !== uniqueEdges.length; index3++)
            if (uniqueEdges[index3].almostEquals(i) || uniqueEdges[index3].almostEquals(i)) {
              h = !0
              break
            }
          h || uniqueEdges.push(i.clone())
        }
      }
    }
    computeNormals() {
      this.faceNormals.length = this.faces.length
      for (let index = 0; index < this.faces.length; index++) {
        for (let index2 = 0; index2 < this.faces[index].length; index2++)
          if (!this.vertices[this.faces[index][index2]]) throw new Error(`Vertex ${this.faces[index][index2]} not found!`)
        let n = this.faceNormals[index] || new p()
        ;(this.getFaceNormal(index, n), n.negate(n), (this.faceNormals[index] = n))
        let vertice = this.vertices[this.faces[index][0]]
        if (n.dot(vertice) < 0) {
          console.error(
            `.faceNormals[${index}] = Vec3(${n.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`,
          )
          for (let index3 = 0; index3 < this.faces[index].length; index3++)
            console.warn(
              `.vertices[${this.faces[index][index3]}] = Vec3(${this.vertices[this.faces[index][index3]].toString()})`,
            )
        }
      }
    }
    /** @param {number} t @param {C.Vec3} n */
    getFaceNormal(t, n) {
      let face = this.faces[t],
        vertice = this.vertices[face[0]],
        vertice2 = this.vertices[face[1]],
        vertice3 = this.vertices[face[2]]
      s.computeNormal(vertice, vertice2, vertice3, n)
    }
    /** @param {C.Vec3} t @param {C.Vec3} n @param {C.Vec3} e @param {C.Vec3} i */
    static computeNormal(t, n, e, i) {
      let o = new p(),
        r = new p()
      ;(n.vsub(t, r), e.vsub(n, o), o.cross(r, i), i.isZero() || i.normalize())
    }
    /** @param {C.Vec3} t
     * @param {C.Quaternion} n
     * @param {C.ConvexPolyhedron} e
     * @param {C.Vec3} i
     * @param {C.Quaternion} o
     * @param {C.Vec3} r
     * @param {number} a
     * @param {number} c
     * @param {C.ConvexPolyhedronContactPoint[]} l */
    clipAgainstHull(t, n, e, i, o, r, a, c, l) {
      let h = new p(),
        d = -1,
        u = -Number.MAX_VALUE
      for (let index = 0; index < e.faces.length; index++) {
        ;(h.copy(e.faceNormals[index]), o.vmult(h, h))
        let g = h.dot(r)
        g > u && ((u = g), (d = index))
      }
      let f = []
      for (let index2 = 0; index2 < e.faces[d].length; index2++) {
        let vertice = e.vertices[e.faces[d][index2]],
          y = new p()
        ;(y.copy(vertice), o.vmult(y, y), i.vadd(y, y), f.push(y))
      }
      d >= 0 && this.clipFaceAgainstHull(r, t, n, f, a, c, l)
    }
    /** @param {C.ConvexPolyhedron} t
     * @param {C.Vec3} n
     * @param {C.Quaternion} e
     * @param {C.Vec3} i
     * @param {C.Quaternion} o
     * @param {C.Vec3} r
     * @param {number[]|null} [a]
     * @param {number[]|null} [c] */
    findSeparatingAxis(t, n, e, i, o, r, a, c) {
      let l = new p(),
        h = new p(),
        d = new p(),
        u = new p(),
        f = new p(),
        m = new p(),
        MAX_VALUE = Number.MAX_VALUE,
        y = this
      if (y.uniqueAxes)
        for (let index = 0; index !== y.uniqueAxes.length; index++) {
          e.vmult(y.uniqueAxes[index], l)
          let v = y.testSepAxis(l, t, n, e, i, o)
          if (v === !1) return !1
          v < MAX_VALUE && ((MAX_VALUE = v), r.copy(l))
        }
      else {
        let w = a ? a.length : y.faces.length
        for (let index2 = 0; index2 < w; index2++) {
          let b = a ? a[index2] : index2
          ;(l.copy(y.faceNormals[b]), e.vmult(l, l))
          let M = y.testSepAxis(l, t, n, e, i, o)
          if (M === !1) return !1
          M < MAX_VALUE && ((MAX_VALUE = M), r.copy(l))
        }
      }
      if (t.uniqueAxes)
        for (let index3 = 0; index3 !== t.uniqueAxes.length; index3++) {
          o.vmult(t.uniqueAxes[index3], h)
          let v = y.testSepAxis(h, t, n, e, i, o)
          if (v === !1) return !1
          v < MAX_VALUE && ((MAX_VALUE = v), r.copy(h))
        }
      else {
        let w = c ? c.length : t.faces.length
        for (let index4 = 0; index4 < w; index4++) {
          let b = c ? c[index4] : index4
          ;(h.copy(t.faceNormals[b]), o.vmult(h, h))
          let M = y.testSepAxis(h, t, n, e, i, o)
          if (M === !1) return !1
          M < MAX_VALUE && ((MAX_VALUE = M), r.copy(h))
        }
      }
      for (let w = 0; w !== y.uniqueEdges.length; w++) {
        e.vmult(y.uniqueEdges[w], u)
        for (let v = 0; v !== t.uniqueEdges.length; v++)
          if ((o.vmult(t.uniqueEdges[v], f), u.cross(f, m), !m.almostZero())) {
            m.normalize()
            let b = y.testSepAxis(m, t, n, e, i, o)
            if (b === !1) return !1
            b < MAX_VALUE && ((MAX_VALUE = b), r.copy(m))
          }
      }
      return (i.vsub(n, d), d.dot(r) > 0 && r.negate(r), !0)
    }
    /** @param {C.Vec3} t
     * @param {C.ConvexPolyhedron} n
     * @param {C.Vec3} e
     * @param {C.Quaternion} i
     * @param {C.Vec3} o
     * @param {C.Quaternion} r */
    testSepAxis(t, n, e, i, o, r) {
      let a = this
      ;(s.project(a, t, e, i, In), s.project(n, t, o, r, Fn))
      let c = In[0],
        l = In[1],
        h = Fn[0],
        d = Fn[1]
      if (c < d || h < l) return !1
      let u = c - d,
        f = h - l
      return u < f ? u : f
    }
    /** @param {number} t @param {C.Vec3} position2 */
    calculateLocalInertia(t, position2) {
      let position3 = new p(),
        position4 = new p()
      this.computeLocalAABB(position4, position3)
      let o = position3.x - position4.x,
        r = position3.y - position4.y,
        a = position3.z - position4.z
      ;((position2.x = (1 / 12) * t * (2 * r * 2 * r + 2 * a * 2 * a)),
        (position2.y = (1 / 12) * t * (2 * o * 2 * o + 2 * a * 2 * a)),
        (position2.z = (1 / 12) * t * (2 * r * 2 * r + 2 * o * 2 * o)))
    }
    /** @param {number} t */
    getPlaneConstantOfFace(t) {
      let face = this.faces[t],
        faceNormal = this.faceNormals[t],
        vertice = this.vertices[face[0]]
      return -faceNormal.dot(vertice)
    }
    /** @param {C.Vec3} t
     * @param {C.Vec3} n
     * @param {C.Quaternion} e
     * @param {C.Vec3[]} i
     * @param {number} o
     * @param {number} r
     * @param {C.ConvexPolyhedronContactPoint[]} a */
    clipFaceAgainstHull(t, n, e, i, o, r, a) {
      let c = new p(),
        l = new p(),
        h = new p(),
        d = new p(),
        u = new p(),
        f = new p(),
        m = new p(),
        normal = new p(),
        y = this,
        /** @type {C.Vec3[]} */
        w = [],
        v = i,
        b = w,
        M = -1,
        MAX_VALUE = Number.MAX_VALUE
      for (let index = 0; index < y.faces.length; index++) {
        ;(c.copy(y.faceNormals[index]), e.vmult(c, c))
        let k = c.dot(t)
        k < MAX_VALUE && ((MAX_VALUE = k), (M = index))
      }
      if (M < 0) return
      let face = /** @type {number[] & {connectedFaces:number[]}} */ (y.faces[M])
      face.connectedFaces = []
      for (let index2 = 0; index2 < y.faces.length; index2++)
        for (let index3 = 0; index3 < y.faces[index2].length; index3++)
          face.indexOf(y.faces[index2][index3]) !== -1 &&
            index2 !== M &&
            face.connectedFaces.indexOf(index2) === -1 &&
            face.connectedFaces.push(index2)
      let x = face.length
      for (let index4 = 0; index4 < x; index4++) {
        let vertice = y.vertices[face[index4]],
          vertice2 = y.vertices[face[(index4 + 1) % x]]
        ;(vertice.vsub(vertice2, l),
          h.copy(l),
          e.vmult(h, h),
          n.vadd(h, h),
          d.copy(this.faceNormals[M]),
          e.vmult(d, d),
          n.vadd(d, d),
          h.cross(d, u),
          u.negate(u),
          f.copy(vertice),
          e.vmult(f, f),
          n.vadd(f, f))
        let connectedFace = face.connectedFaces[index4]
        m.copy(this.faceNormals[connectedFace])
        let planeConstantOfFace = this.getPlaneConstantOfFace(connectedFace)
        ;(normal.copy(m), e.vmult(normal, normal))
        let T = planeConstantOfFace - normal.dot(n)
        for (this.clipFaceAgainstPlane(v, b, normal, T); v.length;) v.shift()
        for (; b.length;) v.push(/** @type {C.Vec3} */ (b.shift()))
      }
      m.copy(this.faceNormals[M])
      let planeConstantOfFace2 = this.getPlaneConstantOfFace(M)
      ;(normal.copy(m), e.vmult(normal, normal))
      let B = planeConstantOfFace2 - normal.dot(n)
      for (let S = 0; S < v.length; S++) {
        let depth = normal.dot(v[S]) + B
        if ((depth <= o && (console.log(`clamped: depth=${depth} to minDist=${o}`), (depth = o)), depth <= r)) {
          let point = v[S]
          if (depth <= 1e-6) {
            let E = {
              point,
              normal,
              depth,
            }
            a.push(E)
          }
        }
      }
    }
    /** @param {C.Vec3[]} t @param {C.Vec3[]} n @param {C.Vec3} e @param {number} i */
    clipFaceAgainstPlane(t, n, e, i) {
      let o,
        r,
        a = t.length
      if (a < 2) return n
      let c = t[t.length - 1],
        from = t[0]
      o = e.dot(c) + i
      for (let index = 0; index < a; index++) {
        if (((from = t[index]), (r = e.dot(from) + i), o < 0)) {
          if (r < 0) {
            let d = new p()
            ;(d.copy(from), n.push(d))
          } else {
            let fraction = new p()
            ;(c.lerp(from, o / (o - r), fraction), n.push(fraction))
          }
        } else if (r < 0) {
          let fraction2 = new p()
          ;(c.lerp(from, o / (o - r), fraction2), n.push(fraction2), n.push(from))
        }
        ;((c = from), (o = r))
      }
      return n
    }
    /** @param {C.Vec3} t @param {C.Quaternion} n */
    computeWorldVertices(t, n) {
      for (; this.worldVertices.length < this.vertices.length;) this.worldVertices.push(new p())
      let vertices = this.vertices,
        worldVertices = this.worldVertices
      for (let index = 0; index !== this.vertices.length; index++) (n.vmult(vertices[index], worldVertices[index]), t.vadd(worldVertices[index], worldVertices[index]))
      this.worldVerticesNeedsUpdate = !1
    }
    /** @param {C.Vec3} position2 @param {C.Vec3} position3 */
    computeLocalAABB(position2, position3) {
      let vertices = this.vertices
      ;(position2.set(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        position3.set(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE))
      for (let index = 0; index < this.vertices.length; index++) {
        let vertice = vertices[index]
        ;(vertice.x < position2.x ? (position2.x = vertice.x) : vertice.x > position3.x && (position3.x = vertice.x),
          vertice.y < position2.y ? (position2.y = vertice.y) : vertice.y > position3.y && (position3.y = vertice.y),
          vertice.z < position2.z ? (position2.z = vertice.z) : vertice.z > position3.z && (position3.z = vertice.z))
      }
    }
    /** @param {C.Quaternion} t */
    computeWorldFaceNormals(t) {
      let n = this.faceNormals.length
      for (; this.worldFaceNormals.length < n;) this.worldFaceNormals.push(new p())
      let faceNormals = this.faceNormals,
        worldFaceNormals = this.worldFaceNormals
      for (let index = 0; index !== n; index++) t.vmult(faceNormals[index], worldFaceNormals[index])
      this.worldFaceNormalsNeedsUpdate = !1
    }
    updateBoundingSphereRadius() {
      let t = 0,
        vertices = this.vertices
      for (let index = 0; index !== vertices.length; index++) {
        let i = vertices[index].lengthSquared()
        i > t && (t = i)
      }
      this.boundingSphereRadius = Math.sqrt(t)
    }
    /** @param {C.Vec3} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Vec3} i */
    calculateWorldAABB(t, n, e, i) {
      let vertices = this.vertices,
        r,
        a,
        c,
        l,
        h,
        d,
        u = new p()
      for (let index = 0; index < vertices.length; index++) {
        ;(u.copy(vertices[index]), n.vmult(u, u), t.vadd(u, u))
        let position2 = u
        ;((r === void 0 || position2.x < r) && (r = position2.x),
          (l === void 0 || position2.x > l) && (l = position2.x),
          (a === void 0 || position2.y < a) && (a = position2.y),
          (h === void 0 || position2.y > h) && (h = position2.y),
          (c === void 0 || position2.z < c) && (c = position2.z),
          (d === void 0 || position2.z > d) && (d = position2.z))
      }
      ;(e.set(/** @type {number} */ (r), /** @type {number} */ (a), /** @type {number} */ (c)), i.set(/** @type {number} */ (l), /** @type {number} */ (h), /** @type {number} */ (d)))
    }
    volume() {
      return (4 * Math.PI * this.boundingSphereRadius) / 3
    }
    /** @param {C.Vec3} [t] */
    getAveragePointLocal(t) {
      t === void 0 && (t = new p())
      let vertices = this.vertices
      for (let index = 0; index < vertices.length; index++) t.vadd(vertices[index], t)
      return (t.scale(1 / vertices.length, t), t)
    }
    /** @param {C.Vec3} t @param {C.Quaternion} n */
    transformAllPoints(t, n) {
      let e = this.vertices.length,
        vertices = this.vertices
      if (n) {
        for (let index = 0; index < e; index++) {
          let vertice = vertices[index]
          n.vmult(vertice, vertice)
        }
        for (let index2 = 0; index2 < this.faceNormals.length; index2++) {
          let faceNormal = this.faceNormals[index2]
          n.vmult(faceNormal, faceNormal)
        }
      }
      if (t)
        for (let index3 = 0; index3 < e; index3++) {
          let vertice2 = vertices[index3]
          vertice2.vadd(t, vertice2)
        }
    }
    /** @param {C.Vec3} t */
    pointIsInside(t) {
      let vertices = this.vertices,
        faces = this.faces,
        faceNormals = this.faceNormals,
        o = null,
        r = new p()
      this.getAveragePointLocal(r)
      for (let index = 0; index < this.faces.length; index++) {
        let faceNormal = faceNormals[index],
          vertice = vertices[faces[index][0]],
          h = new p()
        t.vsub(vertice, h)
        let d = faceNormal.dot(h),
          u = new p()
        r.vsub(vertice, u)
        let f = faceNormal.dot(u)
        if ((d < 0 && f > 0) || (d > 0 && f < 0)) return !1
      }
      return o ? 1 : -1
    }
    /** @param {C.ConvexPolyhedron} t
     * @param {C.Vec3} n
     * @param {C.Vec3} e
     * @param {C.Quaternion} i
     * @param {number[]} o */
    static project(t, n, e, i, o) {
      let r = t.vertices.length,
        a = vr,
        c = 0,
        l = 0,
        h = gr,
        vertices = t.vertices
      ;(h.setZero(), U.vectorToLocalFrame(e, i, n, a), U.pointToLocalFrame(e, i, h, h))
      let u = h.dot(a)
      l = c = vertices[0].dot(a)
      for (let index = 1; index < r; index++) {
        let m = vertices[index].dot(a)
        ;(m > c && (c = m), m < l && (l = m))
      }
      if (((l -= u), (c -= u), l > c)) {
        let f = l
        ;((l = c), (c = f))
      }
      ;((o[0] = c), (o[1] = l))
    }
  },
  /** @type {number[]} */
  In = [],
  /** @type {number[]} */
  Fn = [],
  yr = new p(),
  vr = new p(),
  gr = new p(),
  /** @type {LocalConstructor<typeof import('cannon-es').Box>} */ mt = class s extends PhysicsShape {
    /** @param {C.Vec3} halfExtents */
    constructor(halfExtents) {
      ;(super({
        type: PhysicsShape.types.BOX,
      }),
        (this.halfExtents = halfExtents),
        (this.convexPolyhedronRepresentation = null),
        this.updateConvexPolyhedronRepresentation(),
        this.updateBoundingSphereRadius())
    }
    updateConvexPolyhedronRepresentation() {
      let t = this.halfExtents.x,
        n = this.halfExtents.y,
        e = this.halfExtents.z,
        i = p,
        vertices = [
          new i(-t, -n, -e),
          new i(t, -n, -e),
          new i(t, n, -e),
          new i(-t, n, -e),
          new i(-t, -n, e),
          new i(t, -n, e),
          new i(t, n, e),
          new i(-t, n, e),
        ],
        faces = [
          [3, 2, 1, 0],
          [4, 5, 6, 7],
          [5, 4, 0, 1],
          [2, 3, 7, 6],
          [0, 4, 7, 3],
          [1, 2, 6, 5],
        ],
        axes = [new i(0, 0, 1), new i(0, 1, 0), new i(1, 0, 0)],
        convexPolyhedronRepresentation = new Nn({
          vertices,
          faces,
          axes,
        })
      ;((this.convexPolyhedronRepresentation = convexPolyhedronRepresentation), (convexPolyhedronRepresentation.material = this.material))
    }
    /** @param {number} t @param {C.Vec3} [n] */
    calculateLocalInertia(t, n) {
      return (n === void 0 && (n = new p()), s.calculateInertia(this.halfExtents, t, n), n)
    }
    /** @param {C.Vec3} t @param {number} n @param {C.Vec3} position2 */
    static calculateInertia(t, n, position2) {
      let position3 = t
      ;((position2.x = (1 / 12) * n * (2 * position3.y * 2 * position3.y + 2 * position3.z * 2 * position3.z)),
        (position2.y = (1 / 12) * n * (2 * position3.x * 2 * position3.x + 2 * position3.z * 2 * position3.z)),
        (position2.z = (1 / 12) * n * (2 * position3.y * 2 * position3.y + 2 * position3.x * 2 * position3.x)))
    }
    /** @param {C.Vec3[]} t @param {C.Quaternion} n */
    getSideNormals(t, n) {
      let e = t,
        halfExtents = this.halfExtents
      if (
        (e[0].set(halfExtents.x, 0, 0),
        e[1].set(0, halfExtents.y, 0),
        e[2].set(0, 0, halfExtents.z),
        e[3].set(-halfExtents.x, 0, 0),
        e[4].set(0, -halfExtents.y, 0),
        e[5].set(0, 0, -halfExtents.z),
        n !== void 0)
      )
        for (let index = 0; index !== e.length; index++) n.vmult(e[index], e[index])
      return e
    }
    volume() {
      return 8 * this.halfExtents.x * this.halfExtents.y * this.halfExtents.z
    }
    updateBoundingSphereRadius() {
      this.boundingSphereRadius = this.halfExtents.length()
    }
    /** @param {C.Vec3} t @param {C.Quaternion} n @param {Parameters<C.Box["forEachWorldCorner"]>[2]} e */
    forEachWorldCorner(t, n, e) {
      let halfExtents = this.halfExtents,
        o = [
          [halfExtents.x, halfExtents.y, halfExtents.z],
          [-halfExtents.x, halfExtents.y, halfExtents.z],
          [-halfExtents.x, -halfExtents.y, halfExtents.z],
          [-halfExtents.x, -halfExtents.y, -halfExtents.z],
          [halfExtents.x, -halfExtents.y, -halfExtents.z],
          [halfExtents.x, halfExtents.y, -halfExtents.z],
          [-halfExtents.x, halfExtents.y, -halfExtents.z],
          [halfExtents.x, -halfExtents.y, halfExtents.z],
        ]
      for (let index = 0; index < o.length; index++)
        (Rt.set(o[index][0], o[index][1], o[index][2]), n.vmult(Rt, Rt), t.vadd(Rt, Rt), e(Rt.x, Rt.y, Rt.z))
    }
    /** @param {C.Vec3} t @param {C.Quaternion} n @param {C.Vec3} position2 @param {C.Vec3} position3 */
    calculateWorldAABB(t, n, position2, position3) {
      let halfExtents = this.halfExtents
      ;(Mt[0].set(halfExtents.x, halfExtents.y, halfExtents.z),
        Mt[1].set(-halfExtents.x, halfExtents.y, halfExtents.z),
        Mt[2].set(-halfExtents.x, -halfExtents.y, halfExtents.z),
        Mt[3].set(-halfExtents.x, -halfExtents.y, -halfExtents.z),
        Mt[4].set(halfExtents.x, -halfExtents.y, -halfExtents.z),
        Mt[5].set(halfExtents.x, halfExtents.y, -halfExtents.z),
        Mt[6].set(-halfExtents.x, halfExtents.y, -halfExtents.z),
        Mt[7].set(halfExtents.x, -halfExtents.y, halfExtents.z))
      let r = Mt[0]
      ;(n.vmult(r, r), t.vadd(r, r), position3.copy(r), position2.copy(r))
      for (let index = 1; index < 8; index++) {
        let position4 = Mt[index]
        ;(n.vmult(position4, position4), t.vadd(position4, position4))
        let l = position4.x,
          h = position4.y,
          d = position4.z
        ;(l > position3.x && (position3.x = l),
          h > position3.y && (position3.y = h),
          d > position3.z && (position3.z = d),
          l < position2.x && (position2.x = l),
          h < position2.y && (position2.y = h),
          d < position2.z && (position2.z = d))
      }
    }
  },
  Rt = new p(),
  Mt = [new p(), new p(), new p(), new p(), new p(), new p(), new p(), new p()],
  /** @type {Pick<typeof C.Body,"DYNAMIC"|"STATIC"|"KINEMATIC">} */
  Un = {
    DYNAMIC: 1,
    STATIC: 2,
    KINEMATIC: 4,
  },
  /** @type {Pick<typeof C.Body,"AWAKE"|"SLEEPY"|"SLEEPING">} */
  Xn = {
    AWAKE: 0,
    SLEEPY: 1,
    SLEEPING: 2,
  },
  /** @type {typeof import('cannon-es').Body} */ H = class s extends /** @type {typeof C.EventTarget} */ (Xe) {
    /** @param {ConstructorParameters<typeof C.Body>[0]} [t] */
    constructor(t) {
      ;(t === void 0 && (t = {}),
        super(),
        (this.id = s.idCounter++),
        (this.index = -1),
        (this.world = /** @type {C.World|null} */ (null)),
        (this.vlambda = new p()),
        (this.collisionFilterGroup = typeof t.collisionFilterGroup == 'number' ? t.collisionFilterGroup : 1),
        (this.collisionFilterMask = typeof t.collisionFilterMask == 'number' ? t.collisionFilterMask : -1),
        (this.collisionResponse = typeof t.collisionResponse == 'boolean' ? t.collisionResponse : !0),
        (this.position = new p()),
        (this.previousPosition = new p()),
        (this.interpolatedPosition = new p()),
        (this.initPosition = new p()),
        t.position &&
          (this.position.copy(t.position),
          this.previousPosition.copy(t.position),
          this.interpolatedPosition.copy(t.position),
          this.initPosition.copy(t.position)),
        (this.velocity = new p()),
        t.velocity && this.velocity.copy(t.velocity),
        (this.initVelocity = new p()),
        (this.force = new p()))
      let mass = typeof t.mass == 'number' ? t.mass : 0
      ;((this.mass = mass),
        (this.invMass = mass > 0 ? 1 / mass : 0),
        (this.material = t.material || null),
        (this.linearDamping = typeof t.linearDamping == 'number' ? t.linearDamping : 0.01),
        (this.type = mass <= 0 ? s.STATIC : s.DYNAMIC),
        typeof t.type == typeof s.STATIC && (this.type = /** @type {C.BodyType} */ (t.type)),
        (this.allowSleep = typeof t.allowSleep < 'u' ? /** @type {boolean} */ (t.allowSleep) : !0),
        (this.sleepState = /** @type {C.Body["sleepState"]} */ (s.AWAKE)),
        (this.sleepSpeedLimit = typeof t.sleepSpeedLimit < 'u' ? /** @type {number} */ (t.sleepSpeedLimit) : 0.1),
        (this.sleepTimeLimit = typeof t.sleepTimeLimit < 'u' ? /** @type {number} */ (t.sleepTimeLimit) : 1),
        (this.timeLastSleepy = 0),
        (this.wakeUpAfterNarrowphase = !1),
        (this.torque = new p()),
        (this.quaternion = new PhysicsQuaternion()),
        (this.initQuaternion = new PhysicsQuaternion()),
        (this.previousQuaternion = new PhysicsQuaternion()),
        (this.interpolatedQuaternion = new PhysicsQuaternion()),
        t.quaternion &&
          (this.quaternion.copy(t.quaternion),
          this.initQuaternion.copy(t.quaternion),
          this.previousQuaternion.copy(t.quaternion),
          this.interpolatedQuaternion.copy(t.quaternion)),
        (this.angularVelocity = new p()),
        t.angularVelocity && this.angularVelocity.copy(t.angularVelocity),
        (this.initAngularVelocity = new p()),
        (this.shapes = /** @type {C.Shape[]} */ ([])),
        (this.shapeOffsets = /** @type {C.Vec3[]} */ ([])),
        (this.shapeOrientations = /** @type {C.Quaternion[]} */ ([])),
        (this.inertia = new p()),
        (this.invInertia = new p()),
        (this.invInertiaWorld = new PhysicsMatrix3()),
        (this.invMassSolve = 0),
        (this.invInertiaSolve = new p()),
        (this.invInertiaWorldSolve = new PhysicsMatrix3()),
        (this.fixedRotation = typeof t.fixedRotation < 'u' ? /** @type {boolean} */ (t.fixedRotation) : !1),
        (this.angularDamping = typeof t.angularDamping < 'u' ? /** @type {number} */ (t.angularDamping) : 0.01),
        (this.linearFactor = new p(1, 1, 1)),
        t.linearFactor && this.linearFactor.copy(t.linearFactor),
        (this.angularFactor = new p(1, 1, 1)),
        t.angularFactor && this.angularFactor.copy(t.angularFactor),
        (this.aabb = new ft()),
        (this.aabbNeedsUpdate = !0),
        (this.boundingRadius = 0),
        (this.wlambda = new p()),
        (this.isTrigger = !!t.isTrigger),
        t.shape && this.addShape(t.shape),
        this.updateMassProperties())
    }
    wakeUp() {
      let sleepState = this.sleepState
      ;((this.sleepState = s.AWAKE),
        (this.wakeUpAfterNarrowphase = !1),
        sleepState === s.SLEEPING && this.dispatchEvent(s.wakeupEvent))
    }
    sleep() {
      ;((this.sleepState = s.SLEEPING),
        this.velocity.set(0, 0, 0),
        this.angularVelocity.set(0, 0, 0),
        (this.wakeUpAfterNarrowphase = !1))
    }
    /** @param {number} timeLastSleepy */
    sleepTick(timeLastSleepy) {
      if (this.allowSleep) {
        let sleepState = this.sleepState,
          e = this.velocity.lengthSquared() + this.angularVelocity.lengthSquared(),
          i = this.sleepSpeedLimit ** 2
        sleepState === s.AWAKE && e < i
          ? ((this.sleepState = s.SLEEPY), (this.timeLastSleepy = timeLastSleepy), this.dispatchEvent(s.sleepyEvent))
          : sleepState === s.SLEEPY && e > i
            ? this.wakeUp()
            : sleepState === s.SLEEPY &&
              timeLastSleepy - this.timeLastSleepy > this.sleepTimeLimit &&
              (this.sleep(), this.dispatchEvent(s.sleepEvent))
      }
    }
    updateSolveMassProperties() {
      this.sleepState === s.SLEEPING || this.type === s.KINEMATIC
        ? ((this.invMassSolve = 0), this.invInertiaSolve.setZero(), this.invInertiaWorldSolve.setZero())
        : ((this.invMassSolve = this.invMass),
          this.invInertiaSolve.copy(this.invInertia),
          this.invInertiaWorldSolve.copy(this.invInertiaWorld))
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    pointToLocalFrame(t, n) {
      return (
        n === void 0 && (n = new p()),
        t.vsub(this.position, n),
        this.quaternion.conjugate().vmult(n, n),
        n
      )
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    vectorToLocalFrame(t, n) {
      return (n === void 0 && (n = new p()), this.quaternion.conjugate().vmult(t, n), n)
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    pointToWorldFrame(t, n) {
      return (n === void 0 && (n = new p()), this.quaternion.vmult(t, n), n.vadd(this.position, n), n)
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    vectorToWorldFrame(t, n) {
      return (n === void 0 && (n = new p()), this.quaternion.vmult(t, n), n)
    }
    /** @param {C.Shape} t @param {C.Vec3} [n] @param {C.Quaternion} [e] */
    addShape(t, n, e) {
      let i = new p(),
        o = new PhysicsQuaternion()
      return (
        n && i.copy(n),
        e && o.copy(e),
        this.shapes.push(t),
        this.shapeOffsets.push(i),
        this.shapeOrientations.push(o),
        this.updateMassProperties(),
        this.updateBoundingRadius(),
        (this.aabbNeedsUpdate = !0),
        (t.body = this),
        this
      )
    }
    /** @param {C.Shape} t */
    removeShape(t) {
      let n = this.shapes.indexOf(t)
      return n === -1
        ? (console.warn('Shape does not belong to the body'), this)
        : (this.shapes.splice(n, 1),
          this.shapeOffsets.splice(n, 1),
          this.shapeOrientations.splice(n, 1),
          this.updateMassProperties(),
          this.updateBoundingRadius(),
          (this.aabbNeedsUpdate = !0),
          (t.body = null),
          this)
    }
    updateBoundingRadius() {
      let shapes = this.shapes,
        shapeOffsets = this.shapeOffsets,
        e = shapes.length,
        boundingRadius = 0
      for (let index = 0; index !== e; index++) {
        let shape = shapes[index]
        shape.updateBoundingSphereRadius()
        let a = shapeOffsets[index].length(),
          boundingSphereRadius = shape.boundingSphereRadius
        a + boundingSphereRadius > boundingRadius && (boundingRadius = a + boundingSphereRadius)
      }
      this.boundingRadius = boundingRadius
    }
    updateAABB() {
      let shapes = this.shapes,
        shapeOffsets = this.shapeOffsets,
        shapeOrientations = this.shapeOrientations,
        i = shapes.length,
        o = wr,
        r = xr,
        quaternion = this.quaternion,
        aabb = this.aabb,
        l = br
      for (let index = 0; index !== i; index++) {
        let shape = shapes[index]
        ;(quaternion.vmult(shapeOffsets[index], o),
          o.vadd(this.position, o),
          quaternion.mult(shapeOrientations[index], r),
          shape.calculateWorldAABB(o, r, l.lowerBound, l.upperBound),
          index === 0 ? aabb.copy(l) : aabb.extend(l))
      }
      this.aabbNeedsUpdate = !1
    }
    /** @param {boolean} [t] */
    updateInertiaWorld(t) {
      let invInertia = this.invInertia
      if (!(invInertia.x === invInertia.y && invInertia.y === invInertia.z && !t)) {
        let e = Mr,
          i = zr
        ;(e.setRotationFromQuaternion(this.quaternion),
          e.transpose(i),
          e.scale(invInertia, e),
          e.mmult(i, this.invInertiaWorld))
      }
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    applyForce(t, n) {
      if ((n === void 0 && (n = new p()), this.type !== s.DYNAMIC)) return
      this.sleepState === s.SLEEPING && this.wakeUp()
      let e = kr
      ;(n.cross(t, e), this.force.vadd(t, this.force), this.torque.vadd(e, this.torque))
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    applyLocalForce(t, n) {
      if ((n === void 0 && (n = new p()), this.type !== s.DYNAMIC)) return
      let e = Br,
        i = Er
      ;(this.vectorToWorldFrame(t, e), this.vectorToWorldFrame(n, i), this.applyForce(e, i))
    }
    /** @param {C.Vec3} t */
    applyTorque(t) {
      this.type === s.DYNAMIC &&
        (this.sleepState === s.SLEEPING && this.wakeUp(), this.torque.vadd(t, this.torque))
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    applyImpulse(t, n) {
      if ((n === void 0 && (n = new p()), this.type !== s.DYNAMIC)) return
      this.sleepState === s.SLEEPING && this.wakeUp()
      let e = n,
        i = Sr
      ;(i.copy(t), i.scale(this.invMass, i), this.velocity.vadd(i, this.velocity))
      let o = Cr
      ;(e.cross(t, o), this.invInertiaWorld.vmult(o, o), this.angularVelocity.vadd(o, this.angularVelocity))
    }
    /** @param {C.Vec3} t @param {C.Vec3} [n] */
    applyLocalImpulse(t, n) {
      if ((n === void 0 && (n = new p()), this.type !== s.DYNAMIC)) return
      let e = Ir,
        i = Fr
      ;(this.vectorToWorldFrame(t, e), this.vectorToWorldFrame(n, i), this.applyImpulse(e, i))
    }
    updateMassProperties() {
      let t = Tr
      this.invMass = this.mass > 0 ? 1 / this.mass : 0
      let inertia = this.inertia,
        fixedRotation = this.fixedRotation
      ;(this.updateAABB(),
        t.set(
          (this.aabb.upperBound.x - this.aabb.lowerBound.x) / 2,
          (this.aabb.upperBound.y - this.aabb.lowerBound.y) / 2,
          (this.aabb.upperBound.z - this.aabb.lowerBound.z) / 2,
        ),
        mt.calculateInertia(t, this.mass, inertia),
        this.invInertia.set(
          inertia.x > 0 && !fixedRotation ? 1 / inertia.x : 0,
          inertia.y > 0 && !fixedRotation ? 1 / inertia.y : 0,
          inertia.z > 0 && !fixedRotation ? 1 / inertia.z : 0,
        ),
        this.updateInertiaWorld(!0))
    }
    /** @param {C.Vec3} t @param {C.Vec3} n */
    getVelocityAtWorldPoint(t, n) {
      let e = new p()
      return (t.vsub(this.position, e), this.angularVelocity.cross(e, n), this.velocity.vadd(n, n), n)
    }
    /** @param {number} t @param {boolean} n @param {boolean} e */
    integrate(t, n, e) {
      if (
        (this.previousPosition.copy(this.position),
        this.previousQuaternion.copy(this.quaternion),
        !(this.type === s.DYNAMIC || this.type === s.KINEMATIC) || this.sleepState === s.SLEEPING)
      )
        return
      let velocity = this.velocity,
        angularVelocity = this.angularVelocity,
        position2 = this.position,
        force = this.force,
        torque = this.torque,
        quaternion = this.quaternion,
        invMass = this.invMass,
        invInertiaWorld = this.invInertiaWorld,
        linearFactor = this.linearFactor,
        f = invMass * t
      ;((velocity.x += force.x * f * linearFactor.x), (velocity.y += force.y * f * linearFactor.y), (velocity.z += force.z * f * linearFactor.z))
      let elements = invInertiaWorld.elements,
        angularFactor = this.angularFactor,
        y = torque.x * angularFactor.x,
        w = torque.y * angularFactor.y,
        v = torque.z * angularFactor.z
      ;((angularVelocity.x += t * (elements[0] * y + elements[1] * w + elements[2] * v)),
        (angularVelocity.y += t * (elements[3] * y + elements[4] * w + elements[5] * v)),
        (angularVelocity.z += t * (elements[6] * y + elements[7] * w + elements[8] * v)),
        (position2.x += velocity.x * t),
        (position2.y += velocity.y * t),
        (position2.z += velocity.z * t),
        quaternion.integrate(this.angularVelocity, t, this.angularFactor, quaternion),
        n && (e ? quaternion.normalizeFast() : quaternion.normalize()),
        (this.aabbNeedsUpdate = !0),
        this.updateInertiaWorld())
    }
  }
H.idCounter = 0
H.COLLIDE_EVENT_NAME = 'collide'
H.DYNAMIC = Un.DYNAMIC
H.STATIC = Un.STATIC
H.KINEMATIC = Un.KINEMATIC
H.AWAKE = Xn.AWAKE
H.SLEEPY = Xn.SLEEPY
H.SLEEPING = Xn.SLEEPING
H.wakeupEvent = {
  type: 'wakeup',
}
H.sleepyEvent = {
  type: 'sleepy',
}
H.sleepEvent = {
  type: 'sleep',
}
var wr = new p(),
  xr = new PhysicsQuaternion(),
  br = new ft(),
  Mr = new PhysicsMatrix3(),
  zr = new PhysicsMatrix3(),
  Ar = new PhysicsMatrix3(),
  kr = new p(),
  Br = new p(),
  Er = new p(),
  Sr = new p(),
  Cr = new p(),
  Ir = new p(),
  Fr = new p(),
  Tr = new p(),
  qn = class {
    constructor() {
      ;((this.world = /** @type {C.World|null} */ (null)), (this.useBoundingBoxes = !1), (this.dirty = !0))
    }
    /** @param {C.World} t @param {C.Body[]} n @param {C.Body[]} e */
    collisionPairs(t, n, e) {
      throw new Error('collisionPairs not implemented for this BroadPhase class!')
    }
    /** @param {C.Body} t @param {C.Body} n */
    needBroadphaseCollision(t, n) {
      return !(
        (t.collisionFilterGroup & n.collisionFilterMask) === 0 ||
        (n.collisionFilterGroup & t.collisionFilterMask) === 0 ||
        (((t.type & H.STATIC) !== 0 || t.sleepState === H.SLEEPING) &&
          ((n.type & H.STATIC) !== 0 || n.sleepState === H.SLEEPING))
      )
    }
    /** @param {C.Body} t @param {C.Body} n @param {C.Body[]} e @param {C.Body[]} i */
    intersectionTest(t, n, e, i) {
      this.useBoundingBoxes
        ? this.doBoundingBoxBroadphase(t, n, e, i)
        : this.doBoundingSphereBroadphase(t, n, e, i)
    }
    /** @param {C.Body} t @param {C.Body} n @param {C.Body[]} e @param {C.Body[]} i */
    doBoundingSphereBroadphase(t, n, e, i) {
      let o = Pr
      n.position.vsub(t.position, o)
      let r = (t.boundingRadius + n.boundingRadius) ** 2
      o.lengthSquared() < r && (e.push(t), i.push(n))
    }
    /** @param {C.Body} t @param {C.Body} n @param {C.Body[]} e @param {C.Body[]} i */
    doBoundingBoxBroadphase(t, n, e, i) {
      ;(t.aabbNeedsUpdate && t.updateAABB(),
        n.aabbNeedsUpdate && n.updateAABB(),
        t.aabb.overlaps(n.aabb) && (e.push(t), i.push(n)))
    }
    /** @param {C.Body[]} t @param {C.Body[]} n */
    makePairsUnique(t, n) {
      let e = _r,
        i = Rr,
        o = Nr,
        r = t.length
      for (let index = 0; index !== r; index++) ((i[index] = t[index]), (o[index] = n[index]))
      ;((t.length = 0), (n.length = 0))
      for (let index2 = 0; index2 !== r; index2++) {
        let c = i[index2].id,
          l = o[index2].id,
          /** @type {`${number},${number}`} */
          h = c < l ? `${c},${l}` : `${l},${c}`
        ;((e[h] = index2), e.keys.push(h))
      }
      for (let index3 = 0; index3 !== e.keys.length; index3++) {
        let c = /** @type {`${number},${number}`} */ (e.keys.pop()),
          l = e[c]
        ;(t.push(i[l]), n.push(o[l]), delete e[c])
      }
    }
    /** @param {C.World} t */
    setWorld(t) {}
    /** @param {C.Body} t @param {C.Body} n */
    static boundingSphereCheck(t, n) {
      let e = new p()
      t.position.vsub(n.position, e)
      let shape = t.shapes[0],
        shape2 = n.shapes[0]
      return Math.pow(shape.boundingSphereRadius + shape2.boundingSphereRadius, 2) > e.lengthSquared()
    }
    /** @param {C.World} t @param {C.AABB} n @param {C.Body[]} e @returns {C.Body[]} */
    aabbQuery(t, n, e) {
      return (console.warn('.aabbQuery is not implemented in this Broadphase subclass.'), [])
    }
  },
  Pr = new p()
new p()
new PhysicsQuaternion()
new p()
/** @type {{ keys: (`${number},${number}`)[]; [k:`${number},${number}`]: number }} */
var _r = {
    keys: [],
  },
  /** @type {C.Body[]} */
  Rr = [],
  /** @type {C.Body[]} */
  Nr = []
new p()
var Hl = new p()
new p()
var /** @type {typeof import('cannon-es').NaiveBroadphase} */ NaiveBroadphase = class extends qn {
    constructor() {
      super()
    }
    /** @param {C.World} t @param {C.Body[]} n @param {C.Body[]} e */
    collisionPairs(t, n, e) {
      let bodies = t.bodies,
        o = bodies.length,
        r,
        a
      for (let index = 0; index !== o; index++)
        for (let index2 = 0; index2 !== index; index2++)
          ((r = bodies[index]), (a = bodies[index2]), this.needBroadphaseCollision(r, a) && this.intersectionTest(r, a, n, e))
    }
    /** @param {C.World} t @param {C.AABB} n @param {C.Body[]} [e] */
    aabbQuery(t, n, e) {
      e === void 0 && (e = [])
      for (let index = 0; index < t.bodies.length; index++) {
        let body = t.bodies[index]
        ;(body.aabbNeedsUpdate && body.updateAABB(), body.aabb.overlaps(n) && e.push(body))
      }
      return e
    }
  },
  /** @type {typeof import('cannon-es').RaycastResult} */ RaycastResult = class {
    constructor() {
      ;((this.rayFromWorld = new p()),
        (this.rayToWorld = new p()),
        (this.hitNormalWorld = new p()),
        (this.hitPointWorld = new p()),
        (this.hasHit = !1),
        (this.shape = null),
        (this.body = null),
        (this.hitFaceIndex = -1),
        (this.distance = -1),
        (this.shouldStop = !1))
    }
    reset() {
      ;(this.rayFromWorld.setZero(),
        this.rayToWorld.setZero(),
        this.hitNormalWorld.setZero(),
        this.hitPointWorld.setZero(),
        (this.hasHit = !1),
        (this.shape = null),
        (this.body = null),
        (this.hitFaceIndex = -1),
        (this.distance = -1),
        (this.shouldStop = !1))
    }
    abort() {
      this.shouldStop = !0
    }
    /** @param {C.Vec3} t
     * @param {C.Vec3} n
     * @param {C.Vec3} e
     * @param {C.Vec3} i
     * @param {C.Shape} shape
     * @param {C.Body} body
     * @param {number} distance */
    set(t, n, e, i, shape, body, distance) {
      ;(this.rayFromWorld.copy(t),
        this.rayToWorld.copy(n),
        this.hitNormalWorld.copy(e),
        this.hitPointWorld.copy(i),
        (this.shape = shape),
        (this.body = body),
        (this.distance = distance))
    }
  },
  /** @type {1} */
  Xi,
  /** @type {2} */
  $i,
  /** @type {4} */
  Zi,
  /** @type {128} */
  Ki,
  /** @type {16} */
  Qi,
  /** @type {32} */
  Ji,
  /** @type {256} */
  to,
  /** @type {Pick<typeof C.Ray,"CLOSEST"|"ANY"|"ALL">} */
  $n = {
    CLOSEST: 1,
    ANY: 2,
    ALL: 4,
  }
Xi = PhysicsShape.types.SPHERE
$i = PhysicsShape.types.PLANE
Zi = PhysicsShape.types.BOX
Ki = PhysicsShape.types.CYLINDER
Qi = PhysicsShape.types.CONVEXPOLYHEDRON
Ji = PhysicsShape.types.HEIGHTFIELD
to = PhysicsShape.types.TRIMESH
var /** @type {LocalConstructor<typeof import('cannon-es').Ray>} */ yt = class s {
  get [Xi]() {
    return this._intersectSphere
  }
  get [$i]() {
    return this._intersectPlane
  }
  get [Zi]() {
    return this._intersectBox
  }
  get [Ki]() {
    return this._intersectConvex
  }
  get [Qi]() {
    return this._intersectConvex
  }
  get [Ji]() {
    return this._intersectHeightfield
  }
  get [to]() {
    return this._intersectTrimesh
  }
  /** @param {C.Vec3} [t] @param {C.Vec3} [n] */
  constructor(t, n) {
    ;(t === void 0 && (t = new p()),
      n === void 0 && (n = new p()),
      (this.from = t.clone()),
      (this.to = n.clone()),
      (this.direction = new p()),
      (this.precision = 1e-4),
      (this.checkCollisionResponse = !0),
      (this.skipBackfaces = !1),
      (this.collisionFilterMask = -1),
      (this.collisionFilterGroup = -1),
      (this.mode = /** @type {C.RayMode} */ (s.ANY)),
      (this.result = new RaycastResult()),
      (this.hasHit = !1),
      (this.callback = /** @param {C.RaycastResult} e */ (e) => {}))
  }
  /** @param {C.World} t @param {C.RayOptions} n */
  intersectWorld(t, n) {
    return (
      (this.mode = n.mode || s.ANY),
      (this.result = n.result || new RaycastResult()),
      (this.skipBackfaces = !!n.skipBackfaces),
      (this.collisionFilterMask = typeof n.collisionFilterMask < 'u' ? /** @type {number} */ (n.collisionFilterMask) : -1),
      (this.collisionFilterGroup = typeof n.collisionFilterGroup < 'u' ? /** @type {number} */ (n.collisionFilterGroup) : -1),
      (this.checkCollisionResponse = typeof n.checkCollisionResponse < 'u' ? /** @type {boolean} */ (n.checkCollisionResponse) : !0),
      n.from && this.from.copy(n.from),
      n.to && this.to.copy(n.to),
      (this.callback = n.callback || (() => {})),
      (this.hasHit = !1),
      this.result.reset(),
      this.updateDirection(),
      this.getAABB(qi),
      (Tn.length = 0),
      t.broadphase.aabbQuery(t, qi, Tn),
      this.intersectBodies(Tn),
      this.hasHit
    )
  }
  /** @param {C.Body} t @param {C.RaycastResult} [n] */
  intersectBody(t, n) {
    n && ((this.result = n), this.updateDirection())
    let checkCollisionResponse = this.checkCollisionResponse
    if (
      (checkCollisionResponse && !t.collisionResponse) ||
      (this.collisionFilterGroup & t.collisionFilterMask) === 0 ||
      (t.collisionFilterGroup & this.collisionFilterMask) === 0
    )
      return
    let i = qr,
      o = Lr
    for (let index = 0, a = t.shapes.length; index < a; index++) {
      let shape = t.shapes[index]
      if (
        !(checkCollisionResponse && !shape.collisionResponse) &&
        (t.quaternion.mult(t.shapeOrientations[index], o),
        t.quaternion.vmult(t.shapeOffsets[index], i),
        i.vadd(t.position, i),
        this.intersectShape(shape, o, i, t),
        this.result.shouldStop)
      )
        break
    }
  }
  /** @param {C.Body[]} t @param {C.RaycastResult} [n] */
  intersectBodies(t, n) {
    n && ((this.result = n), this.updateDirection())
    for (let index = 0, i = t.length; !this.result.shouldStop && index < i; index++) this.intersectBody(t[index])
  }
  updateDirection() {
    ;(this.to.vsub(this.from, this.direction), this.direction.normalize())
  }
  /** @param {C.Shape} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Body} i */
  intersectShape(t, n, e, i) {
    let o = this.from
    if (ta(o, this.direction, e) > t.boundingSphereRadius) return
    let a = /** @type {this & Partial<Record<number,(shape:C.Shape,q:C.Quaternion,p:C.Vec3,body:C.Body,reported:C.Shape)=>void>>} */ (this)[/** @type {number} */ (t.type)]
    a && a.call(this, t, n, e, i, t)
  }
  /** @param {C.Box} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Body} i @param {C.Shape} o */
  _intersectBox(t, n, e, i, o) {
    return this._intersectConvex(t.convexPolyhedronRepresentation, n, e, i, o)
  }
  /** @param {C.Plane} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Body} i @param {C.Shape} o */
  _intersectPlane(t, n, e, i, o) {
    let r = this.from,
      a = this.to,
      direction = this.direction,
      l = new p(0, 0, 1)
    n.vmult(l, l)
    let h = new p()
    r.vsub(e, h)
    let d = h.dot(l)
    a.vsub(e, h)
    let u = h.dot(l)
    if (d * u > 0 || r.distanceTo(a) < d) return
    let f = l.dot(direction)
    if (Math.abs(f) < this.precision) return
    let m = new p(),
      g = new p(),
      y = new p()
    r.vsub(e, m)
    let w = -l.dot(m) / f
    ;(direction.scale(w, g), r.vadd(g, y), this.reportIntersection(l, y, o, i, -1))
  }
  /** @param {C.AABB} t */
  getAABB(t) {
    let { lowerBound, upperBound } = t,
      position2 = this.to,
      position3 = this.from
    ;((lowerBound.x = Math.min(position2.x, position3.x)),
      (lowerBound.y = Math.min(position2.y, position3.y)),
      (lowerBound.z = Math.min(position2.z, position3.z)),
      (upperBound.x = Math.max(position2.x, position3.x)),
      (upperBound.y = Math.max(position2.y, position3.y)),
      (upperBound.z = Math.max(position2.z, position3.z)))
  }
  /** @param {C.Heightfield} t @param {C.Quaternion} n @param {C.Vec3} e @param {C.Body} i @param {C.Shape} o */
  _intersectHeightfield(t, n, e, i, o) {
    ;(t.data, t.elementSize)
    let r = Wr
    ;(r.from.copy(this.from),
      r.to.copy(this.to),
      U.pointToLocalFrame(e, n, r.from, r.from),
      U.pointToLocalFrame(e, n, r.to, r.to),
      r.updateDirection())
    let a = Vr,
      c,
      l,
      h,
      d
    ;((c = l = 0), (h = d = t.data.length - 1))
    let u = new ft()
    ;(r.getAABB(u),
      t.getIndexOfPosition(u.lowerBound.x, u.lowerBound.y, a, !0),
      (c = Math.max(c, a[0])),
      (l = Math.max(l, a[1])),
      t.getIndexOfPosition(u.upperBound.x, u.upperBound.y, a, !0),
      (h = Math.min(h, a[0] + 1)),
      (d = Math.min(d, a[1] + 1)))
    for (let index = c; index < h; index++)
      for (let index2 = l; index2 < d; index2++) {
        if (this.result.shouldStop) return
        if ((t.getAabbAtIndex(index, index2, u), !!u.overlapsRay(/** @type {C.Ray} */ (/** @type {PublicRay} */ (r))))) {
          if (
            (t.getConvexTrianglePillar(index, index2, !1),
            U.pointToWorldFrame(e, n, t.pillarOffset, Oe),
            this._intersectConvex(t.pillarConvex, n, Oe, i, o, Li),
            this.result.shouldStop)
          )
            return
          ;(t.getConvexTrianglePillar(index, index2, !0),
            U.pointToWorldFrame(e, n, t.pillarOffset, Oe),
            this._intersectConvex(t.pillarConvex, n, Oe, i, o, Li))
        }
      }
  }
  /** @param {C.Sphere} t
   * @param {C.Quaternion} n
   * @param {C.Vec3} position2
   * @param {C.Body} i
   * @param {C.Shape} o */
  _intersectSphere(t, n, position2, i, o) {
    let position3 = this.from,
      from = this.to,
      radius = t.radius,
      l = (from.x - position3.x) ** 2 + (from.y - position3.y) ** 2 + (from.z - position3.z) ** 2,
      h = 2 * ((from.x - position3.x) * (position3.x - position2.x) + (from.y - position3.y) * (position3.y - position2.y) + (from.z - position3.z) * (position3.z - position2.z)),
      d = (position3.x - position2.x) ** 2 + (position3.y - position2.y) ** 2 + (position3.z - position2.z) ** 2 - radius ** 2,
      to2 = h ** 2 - 4 * l * d,
      fraction = jr,
      m = Or
    if (!(to2 < 0))
      if (to2 === 0) (position3.lerp(from, to2, fraction), fraction.vsub(position2, m), m.normalize(), this.reportIntersection(m, fraction, o, i, -1))
      else {
        let to3 = (-h - Math.sqrt(to2)) / (2 * l),
          to4 = (-h + Math.sqrt(to2)) / (2 * l)
        if (
          (to3 >= 0 &&
            to3 <= 1 &&
            (position3.lerp(from, to3, fraction), fraction.vsub(position2, m), m.normalize(), this.reportIntersection(m, fraction, o, i, -1)),
          this.result.shouldStop)
        )
          return
        to4 >= 0 &&
          to4 <= 1 &&
          (position3.lerp(from, to4, fraction), fraction.vsub(position2, m), m.normalize(), this.reportIntersection(m, fraction, o, i, -1))
      }
  }
  /** @param {C.ConvexPolyhedron} t
   * @param {C.Quaternion} n
   * @param {C.Vec3} e
   * @param {C.Body} i
   * @param {C.Shape} o
   * @param {Parameters<C.Ray["_intersectConvex"]>[5]} [r] */
  _intersectConvex(t, n, e, i, o, r) {
    let a = Hr,
      c = Wi,
      l = (r && r.faceList) || null,
      faces = t.faces,
      vertices = t.vertices,
      faceNormals = t.faceNormals,
      direction = this.direction,
      m = this.from,
      g = this.to,
      y = m.distanceTo(g),
      w = l ? l.length : faces.length,
      v = this.result
    for (let index = 0; !v.shouldStop && index < w; index++) {
      let M = l ? l[index] : index,
        face = faces[M],
        faceNormal = faceNormals[M],
        x = n,
        C = e
      ;(c.copy(vertices[face[0]]), x.vmult(c, c), c.vadd(C, c), c.vsub(m, c), x.vmult(faceNormal, a))
      let B = direction.dot(a)
      if (Math.abs(B) < this.precision) continue
      let S = a.dot(c) / B
      if (!(S < 0)) {
        ;(direction.scale(S, ht), ht.vadd(m, ht), gt.copy(vertices[face[0]]), x.vmult(gt, gt), C.vadd(gt, gt))
        for (let index2 = 1; !v.shouldStop && index2 < face.length - 1; index2++) {
          ;(zt.copy(vertices[face[index2]]),
            At.copy(vertices[face[index2 + 1]]),
            x.vmult(zt, zt),
            x.vmult(At, At),
            C.vadd(zt, zt),
            C.vadd(At, At))
          let P = ht.distanceTo(m)
          !(s.pointInTriangle(ht, gt, zt, At) || s.pointInTriangle(ht, zt, gt, At)) ||
            P > y ||
            this.reportIntersection(a, ht, o, i, M)
        }
      }
    }
  }
  /** @param {C.Trimesh} t
   * @param {C.Quaternion} n
   * @param {C.Vec3} e
   * @param {C.Body} i
   * @param {C.Shape} o
   * @param {Parameters<C.Ray["_intersectTrimesh"]>[5]} [r] */
  _intersectTrimesh(t, n, e, i, o, r) {
    let a = Yr,
      c = Qr,
      l = Jr,
      h = Wi,
      d = Ur,
      position2 = Xr,
      position3 = $r,
      m = Kr,
      g = Zr,
      indices = t.indices
    t.vertices
    let w = this.from,
      v = this.to,
      direction = this.direction
    ;(l.position.copy(e),
      l.quaternion.copy(n),
      U.vectorToLocalFrame(e, n, direction, d),
      U.pointToLocalFrame(e, n, w, position2),
      U.pointToLocalFrame(e, n, v, position3),
      (position3.x *= t.scale.x),
      (position3.y *= t.scale.y),
      (position3.z *= t.scale.z),
      (position2.x *= t.scale.x),
      (position2.y *= t.scale.y),
      (position2.z *= t.scale.z),
      position3.vsub(position2, d),
      d.normalize())
    let M = position2.distanceSquared(position3)
    t.tree.rayQuery(/** @type {C.Ray} */ (/** @type {PublicRay} */ (this)), l, c)
    for (let index = 0, A = c.length; !this.result.shouldStop && index !== A; index++) {
      let x = c[index]
      ;(t.getNormal(x, a), t.getVertex(indices[x * 3], gt), gt.vsub(position2, h))
      let C = d.dot(a),
        B = a.dot(h) / C
      if (B < 0) continue
      ;(d.scale(B, ht), ht.vadd(position2, ht), t.getVertex(indices[x * 3 + 1], zt), t.getVertex(indices[x * 3 + 2], At))
      let S = ht.distanceSquared(position2)
      !(s.pointInTriangle(ht, zt, gt, At) || s.pointInTriangle(ht, gt, zt, At)) ||
        S > M ||
        (U.vectorToWorldFrame(n, a, g),
        U.pointToWorldFrame(e, n, ht, m),
        this.reportIntersection(g, m, o, i, x))
    }
    c.length = 0
  }
  /** @param {C.Vec3} t @param {C.Vec3} n @param {C.Shape} e @param {C.Body} i @param {number} [o] */
  reportIntersection(t, n, e, i, o) {
    let r = this.from,
      a = this.to,
      c = r.distanceTo(n),
      l = this.result
    if (!(this.skipBackfaces && t.dot(this.direction) > 0))
      switch (((l.hitFaceIndex = typeof o < 'u' ? /** @type {number} */ (o) : -1), this.mode)) {
        case s.ALL:
          ;((this.hasHit = !0), l.set(r, a, t, n, e, i, c), (l.hasHit = !0), this.callback(l))
          break
        case s.CLOSEST:
          ;(c < l.distance || !l.hasHit) && ((this.hasHit = !0), (l.hasHit = !0), l.set(r, a, t, n, e, i, c))
          break
        case s.ANY:
          ;((this.hasHit = !0), (l.hasHit = !0), l.set(r, a, t, n, e, i, c), (l.shouldStop = !0))
          break
      }
  }
  /** @param {C.Vec3} t @param {C.Vec3} n @param {C.Vec3} e @param {C.Vec3} i */
  static pointInTriangle(t, n, e, i) {
    ;(i.vsub(n, Yt), e.vsub(n, ge), t.vsub(n, Pn))
    let o = Yt.dot(Yt),
      r = Yt.dot(ge),
      a = Yt.dot(Pn),
      c = ge.dot(ge),
      l = ge.dot(Pn),
      h,
      d
    return (h = c * a - r * l) >= 0 && (d = o * l - r * a) >= 0 && h + d < o * c - r * r
  }
}
yt.CLOSEST = $n.CLOSEST
yt.ANY = $n.ANY
yt.ALL = $n.ALL
var qi = new ft(),
  /** @type {C.Body[]} */
  Tn = [],
  ge = new p(),
  Pn = new p(),
  qr = new p(),
  Lr = new PhysicsQuaternion(),
  ht = new p(),
  gt = new p(),
  zt = new p(),
  At = new p()
new p()
new RaycastResult()
var Li = {
    faceList: [0],
  },
  Oe = new p(),
  Wr = new yt(),
  /** @type {number[]} */
  Vr = [],
  jr = new p(),
  Or = new p(),
  Hr = new p(),
  Gr = new p(),
  Dr = new p(),
  Wi = new p(),
  Yr = new p(),
  Ur = new p(),
  Xr = new p(),
  $r = new p(),
  Zr = new p(),
  Kr = new p()
new ft()
/** @type {number[]} */
var Qr = [],
  Jr = new U(),
  Yt = new p(),
  He = new p()
/** @param {C.Vec3} s @param {C.Vec3} t @param {C.Vec3} n */
function ta(s, t, n) {
  n.vsub(s, Yt)
  let e = Yt.dot(t)
  return (t.scale(e, He), He.vadd(s, He), n.distanceTo(He))
}
var $e = class {
    /** @template {object} T,U @param {T|undefined} t @param {U} n @returns {T & U} */
    static defaults(t, n) {
      t === void 0 && (t = /** @type {T} */ ({}))
      for (let e in n) e in t || (/** @type {Partial<U>} */ (t)[e] = n[e])
      return /** @type {T & U} */ (t)
    }
  },
  Ze = class s {
    /** @param {C.Body} bodyA @param {C.Body} bodyB @param {ConstructorParameters<typeof C.Constraint>[2]} [e] */
    constructor(bodyA, bodyB, e) {
      ;(e === void 0 && (e = {}),
        (e = $e.defaults(e, {
          collideConnected: !0,
          wakeUpBodies: !0,
        })),
        (this.equations = /** @type {C.Equation[]} */ ([])),
        (this.bodyA = bodyA),
        (this.bodyB = bodyB),
        (this.id = s.idCounter++),
        (this.collideConnected = /** @type {boolean} */ (e.collideConnected)),
        e.wakeUpBodies && (bodyA && bodyA.wakeUp(), bodyB && bodyB.wakeUp()))
    }
    update() {
      throw new Error('method update() not implmemented in this Constraint subclass!')
    }
    enable() {
      let equations = this.equations
      for (let index = 0; index < equations.length; index++) equations[index].enabled = !0
    }
    disable() {
      let equations = this.equations
      for (let index = 0; index < equations.length; index++) equations[index].enabled = !1
    }
  }
Ze.idCounter = 0
var Ke = class {
    constructor() {
      ;((this.spatial = new p()), (this.rotational = new p()))
    }
    /** @param {C.JacobianElement} t */
    multiplyElement(t) {
      return t.spatial.dot(this.spatial) + t.rotational.dot(this.rotational)
    }
    /** @param {C.Vec3} t @param {C.Vec3} n */
    multiplyVectors(t, n) {
      return t.dot(this.spatial) + n.dot(this.rotational)
    }
  },
  /** @type {LocalConstructor<typeof import('cannon-es').Equation>} */ Equation = class s {
    /** @param {C.Body} t @param {C.Body} n @param {number} [minForce] @param {number} [maxForce] */
    constructor(t, n, minForce, maxForce) {
      ;(minForce === void 0 && (minForce = -1e6),
        maxForce === void 0 && (maxForce = 1e6),
        (this.id = s.idCounter++),
        (this.minForce = minForce),
        (this.maxForce = maxForce),
        (this.bi = t),
        (this.bj = n),
        (this.a = 0),
        (this.b = 0),
        (this.eps = 0),
        (this.jacobianElementA = new Ke()),
        (this.jacobianElementB = new Ke()),
        (this.enabled = !0),
        (this.multiplier = 0),
        this.setSpookParams(1e7, 4, 1 / 60))
    }
    /** @param {number} t @param {number} n @param {number} e */
    setSpookParams(t, n, e) {
      let i = n,
        o = t,
        r = e
      ;((this.a = 4 / (r * (1 + 4 * i))),
        (this.b = (4 * i) / (1 + 4 * i)),
        (this.eps = 4 / (r * r * o * (1 + 4 * i))))
    }
    /** @param {number} t @param {number} n @param {number} e */
    computeB(t, n, e) {
      let i = this.computeGW(),
        o = this.computeGq(),
        r = this.computeGiMf()
      return -o * t - i * n - r * e
    }
    computeGq() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        position2 = e.position,
        position3 = i.position
      return jacobianElementA.spatial.dot(position2) + jacobianElementB.spatial.dot(position3)
    }
    computeGW() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        velocity = e.velocity,
        velocity2 = i.velocity,
        angularVelocity = e.angularVelocity,
        angularVelocity2 = i.angularVelocity
      return jacobianElementA.multiplyVectors(velocity, angularVelocity) + jacobianElementB.multiplyVectors(velocity2, angularVelocity2)
    }
    computeGWlambda() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        vlambda = e.vlambda,
        vlambda2 = i.vlambda,
        wlambda = e.wlambda,
        wlambda2 = i.wlambda
      return jacobianElementA.multiplyVectors(vlambda, wlambda) + jacobianElementB.multiplyVectors(vlambda2, wlambda2)
    }
    computeGiMf() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        force = e.force,
        torque = e.torque,
        force2 = i.force,
        torque2 = i.torque,
        invMassSolve = e.invMassSolve,
        invMassSolve2 = i.invMassSolve
      return (
        force.scale(invMassSolve, Vi),
        force2.scale(invMassSolve2, ji),
        e.invInertiaWorldSolve.vmult(torque, Oi),
        i.invInertiaWorldSolve.vmult(torque2, Hi),
        jacobianElementA.multiplyVectors(Vi, Oi) + jacobianElementB.multiplyVectors(ji, Hi)
      )
    }
    computeGiMGt() {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        e = this.bi,
        i = this.bj,
        invMassSolve = e.invMassSolve,
        invMassSolve2 = i.invMassSolve,
        invInertiaWorldSolve = e.invInertiaWorldSolve,
        invInertiaWorldSolve2 = i.invInertiaWorldSolve,
        l = invMassSolve + invMassSolve2
      return (
        invInertiaWorldSolve.vmult(jacobianElementA.rotational, Ge),
        (l += Ge.dot(jacobianElementA.rotational)),
        invInertiaWorldSolve2.vmult(jacobianElementB.rotational, Ge),
        (l += Ge.dot(jacobianElementB.rotational)),
        l
      )
    }
    /** @param {number} t */
    addToWlambda(t) {
      let jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        i = this.bi,
        o = this.bj,
        r = ea
      ;(i.vlambda.addScaledVector(i.invMassSolve * t, jacobianElementA.spatial, i.vlambda),
        o.vlambda.addScaledVector(o.invMassSolve * t, jacobianElementB.spatial, o.vlambda),
        i.invInertiaWorldSolve.vmult(jacobianElementA.rotational, r),
        i.wlambda.addScaledVector(t, r, i.wlambda),
        o.invInertiaWorldSolve.vmult(jacobianElementB.rotational, r),
        o.wlambda.addScaledVector(t, r, o.wlambda))
    }
    computeC() {
      return this.computeGiMGt() + this.eps
    }
  }
Equation.idCounter = 0
var Vi = new p(),
  ji = new p(),
  Oi = new p(),
  Hi = new p(),
  Ge = new p(),
  ea = new p(),
  /** @type {typeof import('cannon-es').ContactEquation} */ ContactEquation = class extends /** @type {typeof C.Equation} */ (Equation) {
    /** @param {C.Body} t @param {C.Body} n @param {number} [e] */
    constructor(t, n, e) {
      ;(e === void 0 && (e = 1e6),
        super(t, n, 0, e),
        (this.restitution = 0),
        (this.ri = new p()),
        (this.rj = new p()),
        (this.ni = new p()))
    }
    /** @param {number} t */
    computeB(t) {
      let n = this.a,
        e = this.b,
        i = this.bi,
        o = this.bj,
        r = this.ri,
        a = this.rj,
        c = na,
        l = sa,
        velocity = i.velocity,
        angularVelocity = i.angularVelocity
      ;(i.force, i.torque)
      let velocity2 = o.velocity,
        angularVelocity2 = o.angularVelocity
      ;(o.force, o.torque)
      let m = ia,
        jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB,
        w = this.ni
      ;(r.cross(w, c),
        a.cross(w, l),
        w.negate(jacobianElementA.spatial),
        c.negate(jacobianElementA.rotational),
        jacobianElementB.spatial.copy(w),
        jacobianElementB.rotational.copy(l),
        m.copy(o.position),
        m.vadd(a, m),
        m.vsub(i.position, m),
        m.vsub(r, m))
      let v = w.dot(m),
        b = this.restitution + 1,
        M = b * velocity2.dot(w) - b * velocity.dot(w) + angularVelocity2.dot(l) - angularVelocity.dot(c),
        z = this.computeGiMf()
      return -v * n - M * e - t * z
    }
    getImpactVelocityAlongNormal() {
      let t = oa,
        n = ra,
        e = aa,
        i = ca,
        o = la
      return (
        this.bi.position.vadd(this.ri, e),
        this.bj.position.vadd(this.rj, i),
        this.bi.getVelocityAtWorldPoint(e, t),
        this.bj.getVelocityAtWorldPoint(i, n),
        t.vsub(n, o),
        this.ni.dot(o)
      )
    }
  },
  na = new p(),
  sa = new p(),
  ia = new p(),
  oa = new p(),
  ra = new p(),
  aa = new p(),
  ca = new p(),
  la = new p(),
  /** @type {typeof import('cannon-es').PointToPointConstraint} */ Qe = class extends Ze {
    /** @param {C.Body} t
     * @param {C.Vec3|undefined} n
     * @param {C.Body} e
     * @param {C.Vec3} [i]
     * @param {number} [maxForce] */
    constructor(t, n, e, i, maxForce) {
      ;(n === void 0 && (n = new p()),
        i === void 0 && (i = new p()),
        maxForce === void 0 && (maxForce = 1e6),
        super(t, e),
        (this.pivotA = n.clone()),
        (this.pivotB = i.clone()))
      let r = (this.equationX = new ContactEquation(t, e)),
        a = (this.equationY = new ContactEquation(t, e)),
        c = (this.equationZ = new ContactEquation(t, e))
      ;(this.equations.push(r, a, c),
        (r.minForce = a.minForce = c.minForce = -maxForce),
        (r.maxForce = a.maxForce = c.maxForce = maxForce),
        r.ni.set(1, 0, 0),
        a.ni.set(0, 1, 0),
        c.ni.set(0, 0, 1))
    }
    update() {
      let bodyA = this.bodyA,
        bodyB = this.bodyB,
        equationX = this.equationX,
        equationY = this.equationY,
        equationZ = this.equationZ
      ;(bodyA.quaternion.vmult(this.pivotA, equationX.ri),
        bodyB.quaternion.vmult(this.pivotB, equationX.rj),
        equationY.ri.copy(equationX.ri),
        equationY.rj.copy(equationX.rj),
        equationZ.ri.copy(equationX.ri),
        equationZ.rj.copy(equationX.rj))
    }
  },
  Wn = class extends /** @type {typeof C.Equation} */ (Equation) {
    /** @param {C.Body} t
     * @param {C.Body} n
     * @param {{axisA?:C.Vec3;axisB?:C.Vec3;angle?:number;maxForce?:number}} [e] */
    constructor(t, n, e) {
      e === void 0 && (e = {})
      let i = typeof e.maxForce < 'u' ? /** @type {number} */ (e.maxForce) : 1e6
      ;(super(t, n, -i, i),
        (this.axisA = e.axisA ? e.axisA.clone() : new p(1, 0, 0)),
        (this.axisB = e.axisB ? e.axisB.clone() : new p(0, 1, 0)),
        (this.angle = typeof e.angle < 'u' ? /** @type {number} */ (e.angle) : 0))
    }
    /** @param {number} t */
    computeB(t) {
      let n = this.a,
        e = this.b,
        axisA = this.axisA,
        axisB = this.axisB,
        r = ha,
        a = ua,
        jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB
      ;(axisA.cross(axisB, r), axisB.cross(axisA, a), jacobianElementA.rotational.copy(a), jacobianElementB.rotational.copy(r))
      let h = Math.cos(this.angle) - axisA.dot(axisB),
        d = this.computeGW(),
        u = this.computeGiMf()
      return -h * n - d * e - t * u
    }
  },
  ha = new p(),
  ua = new p(),
  /** @type {typeof import('cannon-es').RotationalEquation} */ RotationalEquation = class extends /** @type {typeof C.Equation} */ (Equation) {
    /** @param {C.Body} t @param {C.Body} n @param {ConstructorParameters<typeof C.RotationalEquation>[2]} [e] */
    constructor(t, n, e) {
      e === void 0 && (e = {})
      let i = typeof e.maxForce < 'u' ? /** @type {number} */ (e.maxForce) : 1e6
      ;(super(t, n, -i, i),
        (this.axisA = e.axisA ? e.axisA.clone() : new p(1, 0, 0)),
        (this.axisB = e.axisB ? e.axisB.clone() : new p(0, 1, 0)),
        (this.maxAngle = Math.PI / 2))
    }
    /** @param {number} t */
    computeB(t) {
      let n = this.a,
        e = this.b,
        axisA = this.axisA,
        axisB = this.axisB,
        r = da,
        a = pa,
        jacobianElementA = this.jacobianElementA,
        jacobianElementB = this.jacobianElementB
      ;(axisA.cross(axisB, r), axisB.cross(axisA, a), jacobianElementA.rotational.copy(a), jacobianElementB.rotational.copy(r))
      let h = Math.cos(this.maxAngle) - axisA.dot(axisB),
        d = this.computeGW(),
        u = this.computeGiMf()
      return -h * n - d * e - t * u
    }
  },
  da = new p(),
  pa = new p(),
  /** @type {typeof import('cannon-es').ConeTwistConstraint} */ ConeTwistConstraint = class extends Qe {
    /** @param {C.Body} t @param {C.Body} n @param {ConstructorParameters<typeof C.ConeTwistConstraint>[2]} [e] */
    constructor(t, n, e) {
      e === void 0 && (e = {})
      let i = typeof e.maxForce < 'u' ? /** @type {number} */ (e.maxForce) : 1e6,
        o = e.pivotA ? e.pivotA.clone() : new p(),
        r = e.pivotB ? e.pivotB.clone() : new p()
      ;(super(t, o, n, r, i),
        (this.axisA = e.axisA ? e.axisA.clone() : new p()),
        (this.axisB = e.axisB ? e.axisB.clone() : new p()),
        (this.collideConnected = !!e.collideConnected),
        (this.angle = typeof e.angle < 'u' ? /** @type {number} */ (e.angle) : 0))
      let a = (this.coneEquation = new Wn(t, n, e)),
        c = (this.twistEquation = new RotationalEquation(t, n, e))
      ;((this.twistAngle = typeof e.twistAngle < 'u' ? /** @type {number} */ (e.twistAngle) : 0),
        (a.maxForce = 0),
        (a.minForce = -i),
        (c.maxForce = 0),
        (c.minForce = -i),
        this.equations.push(a, c))
    }
    update() {
      let bodyA = this.bodyA,
        bodyB = this.bodyB,
        coneEquation = this.coneEquation,
        twistEquation = this.twistEquation
      ;(super.update(),
        bodyA.vectorToWorldFrame(this.axisA, coneEquation.axisA),
        bodyB.vectorToWorldFrame(this.axisB, coneEquation.axisB),
        this.axisA.tangents(twistEquation.axisA, twistEquation.axisA),
        bodyA.vectorToWorldFrame(twistEquation.axisA, twistEquation.axisA),
        this.axisB.tangents(twistEquation.axisB, twistEquation.axisB),
        bodyB.vectorToWorldFrame(twistEquation.axisB, twistEquation.axisB),
        (coneEquation.angle = this.angle),
        (twistEquation.maxAngle = this.twistAngle))
    }
  }
new p()
new p()

export { U, mt, H, NaiveBroadphase, RaycastResult, yt, $e, Equation, ContactEquation, Qe, RotationalEquation, ConeTwistConstraint }
