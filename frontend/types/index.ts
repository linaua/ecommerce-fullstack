export interface User {
  id:         number
  email:      string
  username:   string
  first_name: string
  last_name:  string
  is_staff:   boolean
  is_vendor:  boolean
}

export interface Category {
  id:            number
  name:          string
  slug:          string
  description:   string
  image:         string | null
  product_count: number
}

export interface Product {
  id:               number
  name:             string
  slug:             string
  description:      string
  price:            string
  compare_price:    string | null
  image:            string
  category_name:    string
  discount_percent: number | null
  in_stock:         boolean
  is_featured:      boolean
  avg_rating:       number | null
  reviews:          Review[]
  created_at:       string
}

export interface Review {
  id:         number
  username:   string
  rating:     number
  comment:    string
  created_at: string
}

export interface CartItem {
  product:  Product
  quantity: number
}

export interface Order {
  id:                   string
  status:               string
  total_amount:         string
  items:                OrderItem[]
  shipping_name:        string
  shipping_email:       string
  shipping_address:     string
  shipping_city:        string
  shipping_postal_code: string
  shipping_country:     string
  created_at:           string
}

export interface OrderItem {
  id:            number
  product:       number
  product_name:  string
  product_image: string
  quantity:      number
  price:         string
  subtotal:      string
}

export interface PaginatedResponse<T> {
  count:    number
  next:     string | null
  previous: string | null
  results:  T[]
}