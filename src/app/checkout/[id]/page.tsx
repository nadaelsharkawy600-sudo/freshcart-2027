"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { checkoutSchema, checkoutSchemaType } from "@/schema/checkout.schema";
import { CheckPayment } from "@/CheckoutActions/checkout.action";
import { getUserCart } from "@/CartActions/getUserCart.action";
import { CheckoutCash } from "@/CheckoutActions/CheckoutCash.action";
import { clearCart } from "@/CartActions/clearCart.action";
import { Cart, ProductCartType } from "@/types/cart.type";
import{ useEffect, useState } from "react";
import CartLoading from "@/app/_components/Loading/CartLoading";

export default function Checkout() {
  const { id }: { id: string } = useParams();
  const router = useRouter();

  const [paymentMethod, setPaymentMethod] = useState<"delivery" | "online">("delivery");
  const [cartData, setCartData] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  async function fetchCartData() {
    try {
      setIsLoading(true);
      const data = await getUserCart();
      setCartData(data);
    } catch {
      toast.error("Failed to load cart data");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchCartData();
  }, []);

  const form = useForm({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(checkoutSchema),
  });

  const { handleSubmit } = form;

  async function handleCheckoutOnline(values: checkoutSchemaType) {
    try {
      const res = await CheckPayment(id, values);

      if (res.status === "success") {
        toast.success("Redirecting to payment...");
        router.push(res.session.url);
      } else {
        toast.error(res.message || "Checkout failed");
      }
    } catch {
      toast.error("An error occurred during checkout");
    }
  }

  async function handleCheckoutOnDelivery(values: checkoutSchemaType) {
    try {
      const res = await CheckoutCash(id, values);

      if (res.status === "success") {
        await clearCart();
        toast.success("Order placed successfully!");
        router.push(`/allorders`);
      } else {
        toast.error(res.message || "Checkout failed");
      }
    } catch {
      toast.error("An error occurred during checkout");
    }
  }

  const onSubmit = (values: checkoutSchemaType) => {
    if (paymentMethod === "delivery") {
      handleCheckoutOnDelivery(values);
    } else {
      handleCheckoutOnline(values);
    }
  };

  const totalPrice = cartData?.data?.totalCartPrice ?? 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* LEFT SIDE */}
          <div className="space-y-6">
            {/* Shipping */}
            <div className="bg-white rounded-lg shadow">
              <div className="bg-black text-white p-4">
                <h2 className="font-bold text-lg">Shipping Address</h2>
              </div>

              <form className="p-6 space-y-4">
                <FieldGroup>
                  <Controller
                    name="city"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>City *</FieldLabel>
                        <Input {...field} type="text" />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>

                <FieldGroup>
                  <Controller
                    name="details"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Street Address *</FieldLabel>
                        <Input {...field} type="text" />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>

                <FieldGroup>
                  <Controller
                    name="phone"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Phone *</FieldLabel>
                        <Input {...field} type="tel" />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>
              </form>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-lg shadow p-6 space-y-4">
              <div
                onClick={() => setPaymentMethod("delivery")}
                className={`p-4 border rounded cursor-pointer ${
                  paymentMethod === "delivery"
                    ? "border-black bg-gray-100"
                    : "border-gray-200"
                }`}
              >
                Cash on Delivery
              </div>

              <div
                onClick={() => setPaymentMethod("online")}
                className={`p-4 border rounded cursor-pointer ${
                  paymentMethod === "online"
                    ? "border-black bg-gray-100"
                    : "border-gray-200"
                }`}
              >
                Pay Online
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white rounded-lg shadow h-fit sticky top-4">
            <div className="bg-black text-white p-4">
              <h2 className="font-bold text-lg">
                Order Summary ({cartData?.numOfCartItems ?? 0} items)
              </h2>
            </div>

            <div className="p-6 space-y-4">
              {isLoading ? (
                <CartLoading />
              ) : (
                <>
                  {/* Products */}
                  <div className="space-y-3 border-b pb-4 max-h-80 overflow-y-auto">
                    {cartData?.data?.products?.map(
                      (item: ProductCartType, index: number) => (
                        <div
                          key={item.product._id || index}
                          className="flex justify-between text-sm"
                        >
                          <span>
                            {item.product.title} ({item.count} x {item.price})
                          </span>
                          <span>
                            {(item.count * item.price).toLocaleString()} EGP
                          </span>
                        </div>
                      )
                    )}
                  </div>

                  {/* Subtotal */}
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{totalPrice.toLocaleString()} EGP</span>
                  </div>

                  {/* Total */}
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{totalPrice.toLocaleString()} EGP</span>
                  </div>

                  <Button
                    onClick={handleSubmit(onSubmit)}
                    className="w-full bg-black text-white mt-4"
                  >
                    Place Order
                  </Button>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}