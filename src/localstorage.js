import { useState, useEffect } from "react";
export function useLocalstorage(key) {
  const [value, setvalue] = useState(function () {
    const storedvalue = localStorage.getItem("key");
    return storedvalue ? JSON.parse(storedvalue) : [];
  });
  useEffect(
    function () {
      localStorage.setItem("key", JSON.stringify(value));
    },
    [value, key]
  );
  return [value, setvalue];
}
