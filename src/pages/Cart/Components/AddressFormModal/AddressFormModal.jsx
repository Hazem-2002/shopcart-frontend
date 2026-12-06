import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

// Icons
import {
  MapPin,
  UserRound,
  Phone,
  Mail,
  Building2,
  MapPinned,
  House,
  BriefcaseBusiness,
  Tag,
  X,
  Save,
  Plus,
} from "lucide-react";

// Components
import { Dialog } from "@mui/material";
import Input from "../../../../components/UI/Input";
import Select from "../../../../components/UI/Select";
import Button from "../../../../components/UI/Button";
import IconButton from "../../../../components/UI/IconButton";
import Checkbox from "../../../../components/UI/Checkbox";

// Services
import {
  getCountries,
  getCitiesByCountry,
} from "../../../../services/location/locationApi";

// utils
import { validateAddressForm } from "../../../../utils/validation/addressValidation";

// Toast
import { toast } from "react-toastify";

// Thunks & Actions
import { addAddress } from "../../../../features/addresses/thunks/addAddress";
import { editAddress } from "../../../../features/addresses/thunks/editAddress";

const addressTypes = [
  {
    value: "Home",
    label: "Home",
    icon: House,
  },
  {
    value: "Work",
    label: "Work",
    icon: BriefcaseBusiness,
  },
  {
    value: "Other",
    label: "Other",
    icon: MapPin,
  },
];

const AddressFormModal = ({
  open,
  onClose,
  mode = "add",
  initialData = null,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { defaultAddress } = useSelector((store) => store.addresses);
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);

  const isEdit = mode === "edit";

  const initialFormData = {
    title: "",
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
    country: "",
    city: "",
    district: "",
    street: "",
    building: "",
    apartment: "",
    floor: "",
    postal_code: "",
    isDefault: false,
  };

  const [formData, setFormData] = useState({
    ...initialFormData,
    title: "Home",
    country: "Egypt",
  });

  const [errors, setErrors] = useState({ ...initialFormData });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFormData((prev) => ({
      ...prev,
      isDefault: defaultAddress ? false : true,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch countries
  useEffect(() => {
    const controller = new AbortController();

    const fetchCountries = async () => {
      try {
        const response = await getCountries(controller.signal);

        const countryOptions = response.map((country) => ({
          value: country.name,
          label: country.name,
        }));

        setCountries(countryOptions);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching countries:", error);
        }
      }
    };

    fetchCountries();

    return () => controller.abort();
  }, []);

  // Fetch cities when country changes
  useEffect(() => {
    if (!formData.country) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCities([]);
      return;
    }

    const controller = new AbortController();

    setCities([]);

    const fetchCities = async () => {
      try {
        const response = await getCitiesByCountry(
          formData.country,
          controller.signal,
        );

        const cityOptions = response.map((city) => ({
          value: city,
          label: city,
        }));

        setCities(cityOptions);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching cities:", error);
          setCities([]);
        }
      }
    };

    fetchCities();

    return () => controller.abort();
  }, [formData.country]);

  // Initialize form data when the modal opens or when initialData changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFormData({
      title: initialData?.title || "Home",
      first_name: initialData?.first_name || "",
      last_name: initialData?.last_name || "",
      phone_number: initialData?.phone_number || "",
      email: initialData?.email || "",
      country: initialData?.country || "Egypt",
      city: initialData?.city || "",
      district: initialData?.district || "",
      street: initialData?.street || "",
      building: initialData?.building || "",
      apartment: initialData?.apartment || "",
      floor: initialData?.floor || "",
      postal_code: initialData?.postal_code || "",
      isDefault: initialData?.isDefault || false,
    });
  }, [open, initialData]);

  const handleClose = () => {
    setErrors({ ...initialFormData });
    onClose?.();
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleTypeChange = (title) => {
    setFormData((prev) => ({
      ...prev,
      title,
    }));
  };

  const handleDefaultChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      isDefault: event.target.checked,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { isValid, errors } = validateAddressForm(formData);

    if (!isValid) {
      setErrors(errors);
    }

    try {
      setLoading(true);
      if (isEdit) {
        await dispatch(
          editAddress({ addressId: initialData._id, updatedData: formData }),
        ).unwrap();
      } else {
        await dispatch(addAddress(formData)).unwrap();
      }

      toast.success(`Address ${isEdit ? "updated" : "added"} successfully!`);
      handleClose();
    } catch (error) {
      console.log(
        error.message || "An error occurred while processing the address form.",
      );
      toast.error(
        error.message || "An error occurred while processing the address form.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Main Dialog Title
  const TitleClass =
    "flex items-center gap-2 text-xs font-semibold leading-5 text-text-primary min-[400px]:text-[13px] sm:text-sm";

  // Section Title
  const SectionTitleClass =
    "flex items-center gap-1.5 text-[11px] font-semibold leading-5 text-text-primary min-[400px]:text-xs sm:text-[13px]";

  // Main Dialog Description
  const DescriptionClass =
    "text-[10px] leading-4 text-text-secondary min-[400px]:text-[11px] sm:text-xs";

  // Section Description
  const SectionDescriptionClass =
    "text-[10px] leading-4 text-text-secondary min-[400px]:text-[10.5px] sm:text-[11px]";

  // Main Dialog Icon Container
  const IconContainerClass =
    "flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary sm:size-9";

  // Section Icon Container
  const SectionIconContainerClass =
    "flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary min-[400px]:size-7.5 sm:size-8";

  // Main Dialog Icon
  const IconClass = "size-4 shrink-0 sm:size-[18px]";

  // Section Icon
  const SectionIconClass =
    "size-3.5 shrink-0 min-[400px]:size-4 sm:size-[17px]";

  // Field Class
  const fieldClass = "min-w-0";

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={false}
      disableScrollLock={false}
      slotProps={{
        paper: {
          className:
            "!m-0 !max-w-none !shadow-none !min-h-none !max-h-none !bg-bg-card !w-[95vw] md:!w-[70vw] !rounded-lg !overflow-hidden",
        },
        backdrop: { className: "!bg-black/15" },
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2.5 border-b border-border bg-bg-surface px-3 py-3 min-[375px]:px-3.5 sm:px-5 sm:py-4 lg:px-6">
        {/* Title & Icon */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className={IconContainerClass}>
            {isEdit ? (
              <MapPinned className={IconClass} />
            ) : (
              <Plus className={IconClass} />
            )}
          </div>

          <div className="min-w-0">
            <h2 className={TitleClass}>
              {isEdit ? "Edit Address" : "Add New Address"}
            </h2>

            <p className={`mt-0.5 ${DescriptionClass}`}>
              {isEdit
                ? "Update your delivery address details"
                : "Add a new address for your deliveries"}
            </p>
          </div>
        </div>

        {/* Close Button */}
        <IconButton
          ariaLabel="Close address form"
          onClick={handleClose}
          className="!size-8 !shrink-0 !text-text-secondary hover:!bg-bg-transparent hover:!border-transparent hover:!text-secondary/85 sm:!size-9"
          icon={<X className={IconClass} />}
        />
      </div>

      <div className="!overflow-hidden !h-[81dvh] !pb-3 min-[375px]:!pb-4">
        <div className="!h-full !overflow-y-auto !overflow-x-hidden !pt-3 !px-3 !pb-1 min-[375px]:!pt-3.5 min-[375px]:!px-3.5 sm:!pt-5 sm:!px-5 lg:!pt-6 lg:!px-6 custom-scrollbar">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            {/* Address Type */}
            <section>
              <div className="mb-2.5 flex items-center justify-between gap-2 min-[375px]:mb-3">
                <h3 className={SectionTitleClass}>
                  <span className={SectionIconContainerClass}>
                    <Tag className={SectionIconClass} />
                  </span>
                  Address Type
                </h3>

                <span className={SectionDescriptionClass}>Choose a label</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 min-[375px]:gap-2 sm:gap-3">
                {addressTypes.map(({ value, label, icon: Icon }) => {
                  const selected = formData.title === value;

                  return (
                    <Button
                      key={value}
                      type="button"
                      onClick={() => handleTypeChange(value)}
                      aria-pressed={selected}
                      variant="outlined"
                      active={selected}
                      startIcon={
                        <Icon className="size-3.5 shrink-0 sm:size-4" />
                      }
                      className="!h-7.5 min-[375px]:!h-8.5 sm:!h-9.5"
                    >
                      <span className="truncate">{label}</span>
                    </Button>
                  );
                })}
              </div>
            </section>

            <div className="border-t !border-border" />

            {/* Personal Information */}
            <section>
              <h3 className={`${SectionTitleClass} mb-3 sm:mb-4`}>
                <span className={SectionIconContainerClass}>
                  <UserRound className={SectionIconClass} />
                </span>
                Personal Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div className={fieldClass}>
                  <Input
                    id="first_name"
                    name="first_name"
                    label="First Name"
                    placeholder="Enter first name"
                    value={formData.first_name}
                    onChange={handleChange}
                    startIcon={<UserRound />}
                    error={errors.first_name}
                    helperText={errors.first_name}
                  />
                </div>

                <div className={fieldClass}>
                  <Input
                    id="last_name"
                    name="last_name"
                    label="Last Name"
                    placeholder="Enter last name"
                    value={formData.last_name}
                    onChange={handleChange}
                    startIcon={<UserRound />}
                    error={errors.last_name}
                    helperText={errors.last_name}
                  />
                </div>

                <div className={fieldClass}>
                  <Input
                    id="phone_number"
                    name="phone_number"
                    label="Phone Number"
                    placeholder="01xxxxxxxxx"
                    value={formData.phone_number}
                    onChange={handleChange}
                    startIcon={<Phone />}
                    error={errors.phone_number}
                    helperText={errors.phone_number}
                  />
                </div>

                <div className={fieldClass}>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    startIcon={<Mail />}
                    error={errors.email}
                    helperText={errors.email}
                  />
                </div>
              </div>
            </section>

            <div className="border-t !border-border" />

            {/* Location Details */}
            <section>
              <h3 className={`${SectionTitleClass} mb-3 sm:mb-4`}>
                <span className={SectionIconContainerClass}>
                  <MapPinned className={SectionIconClass} />
                </span>
                Location Details
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div className={fieldClass}>
                  <Select
                    id="country"
                    name="country"
                    label="Country"
                    value={formData.country}
                    onChange={(e) => {
                      const { value } = e.target;
                      console.log("Selected country:", value);
                      setFormData((prev) => ({
                        ...prev,
                        country: value,
                        city: "",
                      }));
                    }}
                    options={countries}
                    placeholder="Select country"
                    searchable={true}
                    error={errors.country}
                    helperText={errors.country}
                  />
                </div>

                <div className={fieldClass}>
                  <Select
                    id="city"
                    name="city"
                    label="City"
                    value={formData.city}
                    onChange={handleChange}
                    options={cities}
                    placeholder="Select city"
                    searchable={true}
                    disabled={!formData.country || cities.length === 0}
                    error={errors.city}
                    helperText={errors.city}
                  />
                </div>

                <div className={fieldClass}>
                  <Input
                    id="district"
                    name="district"
                    label="District"
                    placeholder="Enter district"
                    value={formData.district}
                    onChange={handleChange}
                    startIcon={<MapPin />}
                    error={errors.district}
                    helperText={errors.district}
                  />
                </div>

                <div className={fieldClass}>
                  <Input
                    id="street"
                    name="street"
                    label="Street"
                    placeholder="Enter street name"
                    value={formData.street}
                    onChange={handleChange}
                    startIcon={<MapPin />}
                    error={errors.street}
                    helperText={errors.street}
                  />
                </div>

                <div className={fieldClass}>
                  <Input
                    id="building"
                    name="building"
                    label="Building Number"
                    placeholder="e.g. 25"
                    value={formData.building}
                    onChange={handleChange}
                    startIcon={<Building2 />}
                    error={errors.building}
                    helperText={errors.building}
                  />
                </div>

                <div className={fieldClass}>
                  <Input
                    id="apartment"
                    name="apartment"
                    label="Apartment"
                    placeholder="e.g. 8"
                    value={formData.apartment}
                    onChange={handleChange}
                    startIcon={<House />}
                    error={errors.apartment}
                    helperText={errors.apartment}
                  />
                </div>

                <div className={fieldClass}>
                  <Input
                    id="floor"
                    name="floor"
                    label="Floor"
                    placeholder="e.g. 3"
                    value={formData.floor}
                    onChange={handleChange}
                    startIcon={<Building2 />}
                    error={errors.floor}
                    helperText={errors.floor}
                  />
                </div>

                <div className={fieldClass}>
                  <Input
                    id="postal_code"
                    name="postal_code"
                    label="Postal Code"
                    placeholder="Enter postal code"
                    value={formData.postal_code}
                    onChange={handleChange}
                    startIcon={<MapPin />}
                    error={errors.postal_code}
                    helperText={errors.postal_code}
                  />
                </div>
              </div>
            </section>

            <div className="border-t !border-border" />

            {/* Default Address */}
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-bg-main p-3 min-[375px]:gap-3 min-[375px]:p-3.5 sm:p-4">
              <div className="flex shrink-0 items-center justify-center">
                <Checkbox
                  id="isDefault"
                  checked={formData.isDefault}
                  onChange={handleDefaultChange}
                  className="!mt-0"
                />
              </div>

              <label
                htmlFor="isDefault"
                className="min-w-0 flex-1 cursor-pointer"
              >
                <p className={SectionTitleClass}>Set as default address</p>

                <p className={`mt-0.5 ${SectionDescriptionClass}`}>
                  Use this address automatically for your future orders.
                </p>
              </label>
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-2 border-t border-border pt-3 sm:flex-row sm:justify-end sm:gap-3 sm:pt-4">
              <Button
                type="button"
                variant="outlined"
                onClick={handleClose}
                className="!h-8 !w-full sm:!h-9 sm:!w-auto"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                startIcon={isEdit ? <Save /> : <Plus />}
                className="!h-8 !w-full sm:!h-9 sm:!w-auto !shadow-none hover:!shadow-none"
                variant="contained"
                loading={loading}
              >
                {isEdit ? "Save Changes" : "Add Address"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Dialog>
  );
};

export default React.memo(AddressFormModal);
