import { firestore } from "../config/firebase";
import type { Dish } from "../types/dish";
import type { DocumentData, QueryDocumentSnapshot } from "firebase-admin/firestore";

const DISHES_COLLECTION = "dishes";

const mapDishDocument = (
  snapshot: QueryDocumentSnapshot<DocumentData>
): Dish => {
  const data = snapshot.data();

  return {
    dishId: data.dishId ?? snapshot.id,
    dishName: data.dishName,
    imageUrl: data.imageUrl,
    isPublished: Boolean(data.isPublished)
  };
};

export const getAllDishes = async (): Promise<Dish[]> => {
  const snapshot = await firestore
    .collection(DISHES_COLLECTION)
    .orderBy("dishName", "asc")
    .get();

  return snapshot.docs.map(mapDishDocument);
};

export const toggleDishPublishedStatus = async (
  dishId: string
): Promise<Dish | null> => {
  const dishRef = firestore.collection(DISHES_COLLECTION).doc(dishId);

  const updatedDish = await firestore.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(dishRef);

    if (!snapshot.exists) {
      return null;
    }

    const currentDish = snapshot.data() as Dish;
    const nextPublishedStatus = !Boolean(currentDish.isPublished);

    transaction.update(dishRef, {
      isPublished: nextPublishedStatus,
      updatedAt: new Date().toISOString()
    });

    return {
      dishId: currentDish.dishId ?? snapshot.id,
      dishName: currentDish.dishName,
      imageUrl: currentDish.imageUrl,
      isPublished: nextPublishedStatus
    };
  });

  return updatedDish;
};

export const upsertDishes = async (dishes: Dish[]): Promise<void> => {
  const batch = firestore.batch();

  for (const dish of dishes) {
    const dishRef = firestore.collection(DISHES_COLLECTION).doc(dish.dishId);
    batch.set(
      dishRef,
      {
        ...dish,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    );
  }

  await batch.commit();
};
