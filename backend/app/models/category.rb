class Category < ApplicationRecord
  validates :name, presence: true

  has_many :expenses, dependent: :destroy
end
