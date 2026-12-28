// Builds src/vendor/01_three_vendor.js: a trimmed three.js (MIT licence) for the 3D lesson pictures.
// Run once: node tools/make_three.js  (needs: cd tools && npm install three@0.160.0)
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");
const names = ["Scene","PerspectiveCamera","OrthographicCamera","WebGLRenderer","Group","Object3D","Mesh","Line","LineSegments","Points","Sprite",
 "SphereGeometry","BoxGeometry","CylinderGeometry","ConeGeometry","TorusGeometry","PlaneGeometry","CircleGeometry","RingGeometry","CapsuleGeometry","LatheGeometry","ExtrudeGeometry","ShapeGeometry","TubeGeometry","BufferGeometry","EdgesGeometry","IcosahedronGeometry","DodecahedronGeometry","OctahedronGeometry","TetrahedronGeometry",
 "MeshStandardMaterial","MeshBasicMaterial","MeshLambertMaterial","MeshPhongMaterial","LineBasicMaterial","LineDashedMaterial","PointsMaterial","SpriteMaterial",
 "AmbientLight","DirectionalLight","PointLight","HemisphereLight","SpotLight",
 "Color","Vector2","Vector3","Matrix4","Quaternion","Euler","Shape","Path","CatmullRomCurve3","QuadraticBezierCurve3","LineCurve3","CurvePath","Raycaster","Plane","Box3","MathUtils",
 "CanvasTexture","Float32BufferAttribute","BufferAttribute","InstancedMesh","FogExp2","Fog","AdditiveBlending","DoubleSide","BackSide","FrontSide","SRGBColorSpace","NoToneMapping","ACESFilmicToneMapping","PCFSoftShadowMap","LinearFilter","NearestFilter","RepeatWrapping","ClampToEdgeWrapping","DynamicDrawUsage"];
const entry = path.join(__dirname, "entry3.js");
fs.writeFileSync(entry, "export { " + names.join(", ") + ' } from "three";\n');
const r = esbuild.buildSync({ entryPoints: [entry], bundle: true, minify: true, format: "iife", globalName: "THREE3", write: false, legalComments: "none" });
const out = path.join(__dirname, "..", "src", "vendor");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "01_three_vendor.js"), "/* three.js r160 (MIT licence, mrdoob and contributors), trimmed to the classes the 3D lesson pictures use. */\n" + r.outputFiles[0].text + "\n");
fs.unlinkSync(entry);
console.log("wrote three vendor", Math.round(r.outputFiles[0].text.length / 1024) + " KB");
