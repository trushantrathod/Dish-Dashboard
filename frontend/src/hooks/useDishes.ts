import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  type DocumentData,
  type QueryDocumentSnapshot
} from "firebase/firestore";
import confetti from "canvas-confetti";
import toast from "react-hot-toast";
import { db } from "../lib/firebase";
import { fetchDishes, toggleDish } from "../lib/api";
import type { Dish } from "../types/dish";

const DISHES_QUERY_KEY = ["dishes"];

const mapDishSnapshot = (document: QueryDocumentSnapshot<DocumentData>): Dish => {
  const data = document.data();

  return {
    dishId: data.dishId ?? document.id,
    dishName: data.dishName,
    imageUrl: data.imageUrl,
    isPublished: Boolean(data.isPublished),
    updatedAt: data.updatedAt,
    createdAt: data.createdAt
  };
};

export const useDishes = () => {
  const queryClient = useQueryClient();
  const hasReceivedInitialSnapshot = useRef(false);
  const [realtimePulse, setRealtimePulse] = useState(0);

  const dishesQuery = useQuery({
    queryKey: DISHES_QUERY_KEY,
    queryFn: fetchDishes
  });

  useEffect(() => {
    const dishesRef = collection(db, "dishes");
    const dishesRealtimeQuery = query(dishesRef, orderBy("dishName", "asc"));

    const unsubscribe = onSnapshot(
      dishesRealtimeQuery,
      (snapshot) => {
        const realtimeDishes = snapshot.docs.map(mapDishSnapshot);
        queryClient.setQueryData<Dish[]>(DISHES_QUERY_KEY, realtimeDishes);

        if (hasReceivedInitialSnapshot.current && snapshot.docChanges().length > 0) {
          setRealtimePulse((pulse) => pulse + 1);
          toast.success("Dish Updated", {
            icon: "Live"
          });
        }

        hasReceivedInitialSnapshot.current = true;
      },
      (error) => {
        toast.error(error.message || "Realtime connection failed.");
      }
    );

    return unsubscribe;
  }, [queryClient]);

  const toggleMutation = useMutation({
    mutationFn: toggleDish,
    onSuccess: (updatedDish) => {
      queryClient.setQueryData<Dish[]>(DISHES_QUERY_KEY, (previousDishes) => {
        if (!previousDishes) {
          return [updatedDish];
        }

        return previousDishes.map((dish) =>
          dish.dishId === updatedDish.dishId ? updatedDish : dish
        );
      });

      toast.success(
        `${updatedDish.dishName} is now ${
          updatedDish.isPublished ? "published" : "unpublished"
        }.`
      );

      if (updatedDish.isPublished) {
        void confetti({
          particleCount: 90,
          spread: 64,
          origin: { y: 0.72 },
          colors: ["#F59E0B", "#10B981", "#0F172A", "#FFFFFF"],
          disableForReducedMotion: true
        });
      }
    },
    onError: (error) => {
      const message =
        error instanceof Error
          ? error.message
          : "Could not update the dish status.";

      toast.error(message);
    }
  });

  return {
    dishes: dishesQuery.data ?? [],
    isLoading: dishesQuery.isLoading,
    isError: dishesQuery.isError,
    error: dishesQuery.error,
    refetch: dishesQuery.refetch,
    toggleDish: toggleMutation.mutate,
    togglingDishId: toggleMutation.variables,
    isToggling: toggleMutation.isPending,
    realtimePulse
  };
};
