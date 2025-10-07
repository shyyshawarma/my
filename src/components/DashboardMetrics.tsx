"use client";
import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { AlertTriangle, Activity, MapPin, TrendingUp } from "lucide-react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function MapModel() {
  const { scene } = useGLTF("/models/mine.glb"); // Replace with your map file path
  return <primitive object={scene} scale={0.01} />; // Using same scale as your working model
}

function MapControls() {
  const controlsRef = useRef();
  const { camera } = useThree();

  useEffect(() => {
    const savedPos = localStorage.getItem("mapCameraPosition");
    const savedRot = localStorage.getItem("mapCameraRotation");

    if (savedPos && savedRot) {
      const pos = JSON.parse(savedPos);
      const rot = JSON.parse(savedRot);

      camera.position.set(pos[0], pos[1], pos[2]);
      camera.rotation.set(rot[0], rot[1], rot[2]);

      if (controlsRef.current) {
        // controlsRef.current.update();
      }
    }
  }, [camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan
      enableZoom
      enableRotate
      onChange={(e) => {
        const cam = e.target.object;
        localStorage.setItem("mapCameraPosition", JSON.stringify(cam.position.toArray()));
        localStorage.setItem("mapCameraRotation", JSON.stringify(cam.rotation.toArray()));
      }}
    />
  );
}

const DashboardMetrics = () => {
  const recentAlerts = [
    {
      location: "Jharia Coalfield, Dhanbad",
      risk: "High",
      time: "2 hours ago",
      status: "Active",
    },
    {
      location: "Bokaro Coal Mine, Jharkhand",
      risk: "Moderate",
      time: "5 hours ago",
      status: "Monitoring",
    },
    {
      location: "Piparwar Operational Area, Chatra",
      risk: "Low",
      time: "8 hours ago",
      status: "Resolved",
    },
  ];

  return (
    <div className="h-full flex flex-col gap-4 p-6 overflow-y-auto">
      {/* Map Section */}
      <Card className="p-4 bg-dashboard-card">
        <h3 className="font-semibold text-foreground mb-4">Monitoring Map</h3>
        <div className="relative border rounded overflow-hidden border-border shadow-lg" style={{ width: "100%", height: "400px" }}>
          <Canvas camera={{ position: [-2.1, 0.6, 2.38], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <directionalLight
              color="white"
              position={[5, 5, 5]}
              intensity={1}
            />
            <MapModel />
            <MapControls />
          </Canvas>
        </div>
      </Card>

      {/* Recent Alerts */}
      <Card className="p-4 bg-dashboard-card flex-1">
        <h3 className="font-semibold text-foreground mb-4">Recent Alerts</h3>
        <div className="space-y-3">
          {recentAlerts.map((alert, index) => (
            <div
              key={index}
              className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-medium text-sm text-foreground">
                    {alert.location}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {alert.time}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      alert.risk === "High"
                        ? "bg-destructive/10 text-destructive"
                        : alert.risk === "Moderate"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary/10 text-secondary"
                    }`}
                  >
                    {alert.risk}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {alert.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Stats */}
      {/* <Card className="p-4 bg-dashboard-card">
        <h3 className="font-semibold text-foreground mb-4">System Status</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Sensors Online</span>
            <span className="text-sm font-medium text-secondary">412/425</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Data Sync</span>
            <span className="text-sm font-medium text-secondary">Real-time</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Last Updated</span>
            <span className="text-sm font-medium text-foreground">Just now</span>
          </div>
        </div>
      </Card> */}
    </div>
  );
};

export default DashboardMetrics;
