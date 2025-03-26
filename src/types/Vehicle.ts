import type { Media } from './Media';

interface VehicleCondition {
  created_at: string;
  id: number;
  name: string;
  status: number;
}

interface Transmission {
  id: number;
  created_at: string;
  name: string;
}

export interface Vehicle {
  id: number;
  seller_order_id: number | null;
  registration_type: string | null;
  vehicle_type_id: number;
  slug_en: string | null;
  slug_ar: string | null;
  price: number | null;
  vin_number: string;
  year: number;
  doors: number;
  category_id: number | null;
  make_id: number;
  make_name: string;
  model_id: number;
  model_name: string;
  mvpi_status: string | null;
  grade_id: number | null;
  transmission_id: number | null;
  transmission: Transmission | null;
  body_type_id: number;
  color_id: number;
  gear_box_type_id: number;
  sequence_number: string;
  owner_id: number | null;
  payload: string | null;
  cylinder: string | null;
  engine_number: string | null;
  plate_number: string;
  plate_type: string | null;
  policy_number: string | null;
  policy_type: string | null;
  claim_number: string;
  featured_image_id: number | null;
  fuel_type: string | null;
  locked_at: string | null;
  custom_card_issue_date: string | null;
  custom_card_number: string;
  source: string | null;
  weight: number | null;
  odometer: number | null;
  trim: string | null;
  warranty_condition: string;
  warranty_end_date: string | null;
  vehicle_condition_id: number | null;
  number_of_keys: number | null;
  number_of_accidents: number | null;
  number_of_previous_owners: number | null;
  car_changes_and_additions: string | null;
  status_id: number;
  registration_license_expiry_date: string | null;
  radio: boolean | null;
  load: string | null;
  created_at: string;
  title: string | null;
  description: string;
  color: string;
  body_type: string | null;
  vehicle_condition: string | null;
  gearBoxType: string | null;
  spare_tire: boolean | null;
  battery: boolean | null;
  engine_capacity: string | null;
  interiorColor: string | null;
  exteriorColor: string | null;
  roof: string | null;
  media: Media[];
  vehicleCondition: VehicleCondition;
}
