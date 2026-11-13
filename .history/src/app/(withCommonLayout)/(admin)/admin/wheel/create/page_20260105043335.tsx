"use client";

import { Button } from "@heroui/button";
import FXInput from "@/src/components/form/FXInput";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { ChangeEvent, useState } from "react";
import {
  UploadCloud,
  Plus,
  Trash2,
  Zap,
  Settings,
  Ruler,
  Disc,
  DollarSign,
  Image as ImageIcon,
  Briefcase,
  X,
  Info,
} from "lucide-react";
import { Divider } from "@heroui/divider";
import { motion, AnimatePresence } from "framer-motion";

// Hooks
import { useCreateWheel } from "@/src/hooks/wheel.hook";
import { useGetMakes } from "@/src/hooks/makes.hook";
import { useGetYears } from "@/src/hooks/years.hook";
import { useGetModels } from "@/src/hooks/model.hook";
import { useGetTrims } from "@/src/hooks/trim.hook";
import { useGetCategories } from "@/src/hooks/categories.hook";
import { useGetDrivingTypes } from "@/src/hooks/drivingTypes.hook";
import { useGetTyreSizes } from "@/src/hooks/tyreSize.hook";
import { useGetBrands } from "@/src/hooks/brand.hook";
import { useGetVehicleTypes } from "@/src/hooks/vehicleType.hook";
import { useGetWheelWidths } from "@/src/hooks/wheelWidth.hook";
import { useGetWheelRatios } from "@/src/hooks/wheelRatio.hook";
import { useGetWheelDiameters } from "@/src/hooks/wheelDiameter.hook";
import { useGetWheelWidthTypes } from "@/src/hooks/wheelWhidthType";

interface AddonService {
  name?: string;
  price?: number;
}

export default function AdminWheelPage() {
  const queryClient = useQueryClient();
  const methods = useForm();
  const { handleSubmit, reset, register } = methods;

  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [addonServices, setAddonServices] = useState<AddonService[]>([
    { name: "", price: 0 },
  ]);

  const { mutate: handleCreateWheel, isPending: createWheelPending } =
    useCreateWheel({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_WHEELS"] });
        toast.success("New Alloy Unit Forged Successfully!");
        reset();
        setAddonServices([{ name: "", price: 0 }]);
        setImageFiles([]);
        setImagePreviews([]);
      },
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    const validAddonServices = addonServices.filter(
      (s) => s.name?.trim() !== "" && (s.price || 0) > 0
    );

    const wheelData = {
      ...data,
      installationPrice: data.installationPrice
        ? Number(data.installationPrice)
        : undefined,
      addonServices:
        validAddonServices.length > 0 ? validAddonServices : undefined,
      rimWidth: Number(data.rimWidth) || 0,
      offset: Number(data.offset) || 0,
      hubBoreSize: Number(data.hubBoreSize) || 0,
      numberOFBolts: Number(data.numberOFBolts) || 0,
      loadCapacity: Number(data.loadCapacity) || 0,
      loadRating: Number(data.loadRating) || 0,
      price: Number(data.price) || 0,
      discountPrice: data.discountPrice
        ? Number(data.discountPrice)
        : undefined,
      twoSetDiscountPrice: data.twoSetDiscountPrice
        ? Number(data.twoSetDiscountPrice)
        : undefined,
      fourSetDiscountPrice: data.fourSetDiscountPrice
        ? Number(data.fourSetDiscountPrice)
        : undefined,
      stockQuantity: Number(data.stockQuantity) || 0,
    };

    formData.append("data", JSON.stringify(wheelData));
    imageFiles.forEach((image) => formData.append("images", image));
    handleCreateWheel(formData);
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newFiles = Array.from(files);
    setImageFiles((prev) => [...prev, ...newFiles]);
    newFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        setImagePreviews((prev) => [...prev, reader.result as string]);
      reader.readAsDataURL(file);
    });
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 pb-20">
      {/* 🏎️ Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-600 mb-1">
            <Disc
              size={18}
              className="animate-spin-slow"
            />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic text-gray-400">
              Forging Department
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Forge New <span className="text-indigo-600">Alloy</span>
          </h1>
          <p className="text-sm text-gray-500 font-medium italic">
            Define technical wheel architecture for inventory deployment.
          </p>
        </div>
      </div>

      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-12">
          {/* Section 1: Alloy Identity */}
          <FormSection
            title="Alloy Identity"
            icon={<Settings size={20} />}
            color="indigo">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FXInput
                label="Unit Name"
                name="name"
                rules={{ required: "Required" }}
                placeholder="e.g. Vossen EVO-3"
              />
              <FXInput
                label="Product Line"
                name="productLine"
                placeholder="Luxury Series"
              />
              <FXInput
                label="Short Code / Unit Name"
                name="unitName"
                placeholder="EVO-3-BK"
              />
              <div className="md:col-span-2">
                <FXInput
                  label="Technical Description"
                  name="description"
                  placeholder="Material specs and design details..."
                />
              </div>
              <FXInput
                label="Condition Status"
                name="conditionInfo"
                placeholder="Gloss Black / Chrome"
              />
            </div>
          </FormSection>

          {/* Section 2: Fitment & Compatibility */}
          <FormSection
            title="Fitment & Compatibility"
            icon={<Briefcase size={20} />}
            color="blue">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MakeSelectForWheel register={register} />
              <YearSelectForWheel register={register} />
              <ModelSelectForWheel register={register} />
              <TrimSelectForWheel register={register} />
              <CategorySelectForWheel register={register} />
              <DrivingTypeSelect register={register} />
              <TyreSizeSelect register={register} />
              <BrandSelect register={register} />
              <VehicleSelect register={register} />
              <WidthSelect register={register} />
              <RatioSelect register={register} />
              <DiameterSelect register={register} />
              <WidthTypeSelect register={register} />
            </div>
          </FormSection>

          {/* Section 3: Engineering Metrics */}
          <FormSection
            title="Engineering Metrics"
            icon={<Ruler size={20} />}
            color="emerald">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              <FXInput
                label="Construction Type"
                name="constructionType"
              />
              <FXInput
                label="Warranty Policy"
                name="warranty"
              />
              <FXInput
                label="Wheel Type (Forged/Cast)"
                name="wheelType"
              />
              <FXInput
                label="Rim Width"
                name="rimWidth"
                type="number"
              />
              <FXInput
                label="Offset (ET)"
                name="offset"
                type="number"
              />
              <FXInput
                label="Hub Bore Size"
                name="hubBoreSize"
                type="number"
              />
              <FXInput
                label="Load Capacity (lbs)"
                name="loadCapacity"
                type="number"
              />
              <FXInput
                label="Load Rating"
                name="loadRating"
                type="number"
              />
            </div>
          </FormSection>

          {/* Section 4: Cosmetic & Structural Details */}
          <FormSection
            title="Structural Details"
            icon={<Disc size={20} />}
            color="orange">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <FXInput
                label="Gross Weight"
                name="grossWeight"
              />
              <FXInput
                label="GTIN / Barcode"
                name="GTIN"
              />
              <FXInput
                label="ATV Offset Specs"
                name="ATVOffset"
              />
              <FXInput
                label="Bolts Quantity"
                name="BoltsQuantity"
              />
              <FXInput
                label="Wheel Base Color"
                name="wheelColor"
              />
              <FXInput
                label="Hub Bore Specs"
                name="hubBore"
              />
              <FXInput
                label="Material Type"
                name="materialType"
              />
              <FXInput
                label="Wheel Size (Display)"
                name="wheelSize"
              />
              <FXInput
                label="Accent Color"
                name="wheelAccent"
              />
              <FXInput
                label="Wheel Pieces (1/2/3 pc)"
                name="wheelPieces"
              />
              <FXInput
                label="Bolt Pattern (PCD)"
                name="boltPattern"
              />
              <FXInput
                label="Number of Bolts"
                name="numberOFBolts"
                type="number"
              />
              <FXInput
                label="Surface Finish"
                name="finish"
              />
            </div>
          </FormSection>

          {/* Section 5: Services */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <FormSection
              title="Installation"
              icon={<Zap size={20} />}
              color="orange">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FXInput
                  label="Service Name"
                  name="installationService"
                />
                <FXInput
                  label="Fee ($)"
                  name="installationPrice"
                  type="number"
                />
              </div>
            </FormSection>

            <FormSection
              title="Add-on Services"
              icon={<Plus size={20} />}
              color="blue"
              extra={
                <Button
                  size="sm"
                  onPress={addNewAddonService}
                  className="bg-blue-600 text-white font-bold italic uppercase h-8 rounded-lg">
                  + Add
                </Button>
              }>
              <div className="space-y-3">
                {addonServices.map((service, index) => (
                  <div
                    key={index}
                    className="flex gap-2 items-center">
                    <input
                      className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm"
                      placeholder="Service Name"
                      value={service.name}
                      onChange={(e) =>
                        handleAddonServiceChange(index, "name", e.target.value)
                      }
                    />
                    <input
                      className="w-24 px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm"
                      type="number"
                      placeholder="$"
                      value={service.price}
                      onChange={(e) =>
                        handleAddonServiceChange(
                          index,
                          "price",
                          Number(e.target.value)
                        )
                      }
                    />
                    <Button
                      isIconOnly
                      variant="flat"
                      color="danger"
                      size="sm"
                      onPress={() => removeAddonService(index)}
                      className="rounded-xl">
                      <Trash2 size={14} />
                    </Button>
                  </div>
                ))}
              </div>
            </FormSection>
          </div>

          {/* Section 6: Financials & Stock */}
          <FormSection
            title="Financials & Stock"
            icon={<DollarSign size={20} />}
            color="emerald">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <FXInput
                label="Base Price"
                name="price"
                type="number"
                required
              />
              <FXInput
                label="Discount Price"
                name="discountPrice"
                type="number"
              />
              <FXInput
                label="2x Set Price"
                name="twoSetDiscountPrice"
                type="number"
              />
              <FXInput
                label="4x Set Price"
                name="fourSetDiscountPrice"
                type="number"
              />
              <FXInput
                label="Stock Units"
                name="stockQuantity"
                type="number"
                required
              />
            </div>
          </FormSection>

          {/* Section 7: Media Assets */}
          <FormSection
            title="Media Assets"
            icon={<ImageIcon size={20} />}
            color="rose">
            <div className="space-y-6">
              <label
                htmlFor="images"
                className="flex flex-col items-center justify-center h-48 w-full border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-[32px] bg-gray-50/50 dark:bg-gray-900/30 hover:bg-indigo-600/5 hover:border-indigo-500/50 transition-all cursor-pointer group">
                <div className="bg-indigo-600/10 p-4 rounded-2xl text-indigo-600 group-hover:scale-110 transition-transform">
                  <UploadCloud size={32} />
                </div>
                <p className="mt-3 text-sm font-black uppercase italic tracking-widest text-gray-500">
                  Deploy Unit Visuals
                </p>
                <input
                  multiple
                  id="images"
                  type="file"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              <div className="flex flex-wrap gap-4">
                <AnimatePresence>
                  {imagePreviews.map((url, i) => (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      key={i}
                      className="relative group">
                      <img
                        src={url}
                        className="w-32 h-32 object-cover rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg"
                        alt="preview"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreviews(
                            imagePreviews.filter((_, idx) => idx !== i)
                          );
                          setImageFiles(
                            imageFiles.filter((_, idx) => idx !== i)
                          );
                        }}
                        className="absolute -top-2 -right-2 bg-red-600 text-white p-1 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </FormSection>

          {/* Final Submit Button */}
          <div className="sticky bottom-10 z-50">
            <Button
              type="submit"
              disabled={createWheelPending}
              className="w-full h-20 bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase italic tracking-[0.2em] rounded-[32px] shadow-2xl shadow-indigo-600/40 transition-all active:scale-95">
              {createWheelPending
                ? "Initializing Forge..."
                : "Launch to Inventory"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}

// 🧱 Reusable Form Section Wrapper
const FormSection = ({ title, icon, color, children, extra }: any) => {
  const colorMap: any = {
    orange: "text-orange-600 bg-orange-600/10",
    blue: "text-blue-600 bg-blue-600/10",
    emerald: "text-emerald-600 bg-emerald-600/10",
    rose: "text-rose-600 bg-rose-600/10",
    indigo: "text-indigo-600 bg-indigo-600/10",
  };
  return (
    <div className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 p-6 md:p-10 shadow-xl relative overflow-hidden transition-all hover:shadow-2xl">
      <div className="flex items-center justify-between mb-8 border-b border-gray-50 dark:border-gray-800 pb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${colorMap[color]}`}>{icon}</div>
          <h2 className="text-xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white">
            {title}
          </h2>
        </div>
        {extra}
      </div>
      {children}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 🧱 Reusable Select Wrappers (Logic Refactored)
// ---------------------------------------------------------------------------

const BaseSelect = ({
  label,
  name,
  register,
  options,
  isLoading,
  displayField,
}: any) => (
  <div className="space-y-1.5">
    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
      {label}
    </p>
    <select
      {...register(name, { required: true })}
      className="w-full h-14 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl px-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none">
      <option value="">{`Select ${label}`}</option>
      {isLoading ? (
        <option>Loading...</option>
      ) : (
        options?.map((opt: any) => (
          <option
            key={opt._id}
            value={opt._id}>
            {opt[displayField]}
          </option>
        ))
      )}
    </select>
  </div>
);

const MakeSelectForWheel = ({ register }: any) => {
  const { data: makes, isLoading } = useGetMakes({}) as any;
  return (
    <BaseSelect
      label="Make"
      name="make"
      register={register}
      options={makes?.data}
      isLoading={isLoading}
      displayField="make"
    />
  );
};

const YearSelectForWheel = ({ register }: any) => {
  const { data: year, isLoading } = useGetYears({}) as any;
  return (
    <BaseSelect
      label="Year"
      name="year"
      register={register}
      options={year?.data}
      isLoading={isLoading}
      displayField="year"
    />
  );
};

const ModelSelectForWheel = ({ register }: any) => {
  const { data: model, isLoading } = useGetModels({}) as any;
  return (
    <BaseSelect
      label="Model"
      name="model"
      register={register}
      options={model?.data}
      isLoading={isLoading}
      displayField="model"
    />
  );
};

const TrimSelectForWheel = ({ register }: any) => {
  const { data: trim, isLoading } = useGetTrims({}) as any;
  return (
    <BaseSelect
      label="Trim"
      name="trim"
      register={register}
      options={trim?.data}
      isLoading={isLoading}
      displayField="trim"
    />
  );
};

const CategorySelectForWheel = ({ register }: any) => {
  const { data: category, isLoading } = useGetCategories(undefined) as any;
  return (
    <BaseSelect
      label="Category"
      name="category"
      register={register}
      options={category?.data}
      isLoading={isLoading}
      displayField="name"
    />
  );
};

const DrivingTypeSelect = ({ register }: any) => {
  const { data: drivingType, isLoading } = useGetDrivingTypes() as any;
  return (
    <BaseSelect
      label="Driving Type"
      name="drivingType"
      register={register}
      options={drivingType?.data}
      isLoading={isLoading}
      displayField="title"
    />
  );
};

const TyreSizeSelect = ({ register }: any) => {
  const { data: tireSize, isLoading } = useGetTyreSizes({}) as any;
  return (
    <BaseSelect
      label="Tyre Size"
      name="tireSize"
      register={register}
      options={tireSize?.data}
      isLoading={isLoading}
      displayField="tireSize"
    />
  );
};

const BrandSelect = ({ register }: any) => {
  const { data: brand, isLoading } = useGetBrands({}) as any;
  return (
    <BaseSelect
      label="Brand"
      name="brand"
      register={register}
      options={brand?.data}
      isLoading={isLoading}
      displayField="name"
    />
  );
};

const VehicleSelect = ({ register }: any) => {
  const { data: vehicleType, isLoading } = useGetVehicleTypes({}) as any;
  return (
    <BaseSelect
      label="Vehicle Type"
      name="vehicleType"
      register={register}
      options={vehicleType?.data}
      isLoading={isLoading}
      displayField="vehicleType"
    />
  );
};

const WidthSelect = ({ register }: any) => {
  const { data: width, isLoading } = useGetWheelWidths({}) as any;
  return (
    <BaseSelect
      label="Width"
      name="width"
      register={register}
      options={width?.data}
      isLoading={isLoading}
      displayField="width"
    />
  );
};

const RatioSelect = ({ register }: any) => {
  const { data: ratio, isLoading } = useGetWheelRatios({}) as any;
  return (
    <BaseSelect
      label="Aspect Ratio"
      name="ratio"
      register={register}
      options={ratio?.data}
      isLoading={isLoading}
      displayField="ratio"
    />
  );
};

const DiameterSelect = ({ register }: any) => {
  const { data: diameter, isLoading } = useGetWheelDiameters({}) as any;
  return (
    <BaseSelect
      label="Diameter"
      name="diameter"
      register={register}
      options={diameter?.data}
      isLoading={isLoading}
      displayField="diameter"
    />
  );
};

const WidthTypeSelect = ({ register }: any) => {
  const { data: widthType, isLoading } = useGetWheelWidthTypes({}) as any;
  return (
    <BaseSelect
      label="Width Type"
      name="widthType"
      register={register}
      options={widthType?.data}
      isLoading={isLoading}
      displayField="widthType"
    />
  );
};
