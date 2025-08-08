"use client";
import { useEffect, useState } from "react";
import { apiLocations } from "./api/location/apiLocation";
import { useRouter } from "next/navigation";
import {
  TypeLocation,
  TypeLocationPagination,
} from "./types/typeLocationPagination";
import { useAppDispatch } from "./redux/hooks";
import { setLocations } from "./redux/slices/location.slice";
import Headers from "@/components/headers/Headers";

export default function Home() {
  const [listLocation, setListLocation] =
    useState<TypeLocationPagination | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    apiLocations.apiLocationPaginations(1, 50).then((res) => {
      setListLocation(res);
      dispatch(setLocations(res));
    });
  }, []);

  const handlerNavigate = (id: number) => {
    router.push(`/location/${id}`);
  };

  const handleAdminAccess = () => {
    router.push("/dashboard");
  };

  const handleUserAccess = () => {
    // router.push("/(user)/dashboard");
  };

  const renderLocation = () => {
    return listLocation?.data.map((item: TypeLocation) => {
      return (
        <div
          onClick={() => {
            handlerNavigate(item.id);
          }}
          key={item.id}
          className="cursor-pointer hover:scale-105 transition-all duration-300"
        >
          <img
            src={item.hinhAnh.length > 0 ? item.hinhAnh : "/R.jpeg"}
            alt={item.tenViTri}
            className="w-full h-full object-cover rounded-2xl"
            style={{ width: "200px", height: "200px" }}
          />

          <div className="font-medium text-black p-2">
            {item.tenViTri}/{item.tinhThanh}
          </div>
        </div>
      );
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Headers /> */}
      
      {/* Navigation Buttons */}
      <div className="flex justify-center gap-4 p-4 bg-white shadow-sm">
        <button
          onClick={handleUserAccess}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          User Dashboard
        </button>
        <button
          onClick={handleAdminAccess}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
        >
          Admin Dashboard
        </button>
      </div>

      {/* Main Content */}
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Welcome to Airbnb Clone</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {renderLocation()}
        </div>
      </div>
    </div>
  );
}
