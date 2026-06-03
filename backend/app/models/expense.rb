class Expense < ApplicationRecord
  validate :date_not_after_current_date

  belongs_to :category

  private

  def date_not_after_current_date
    return if date.blank?

    if date > Date.today
      errors.add(:date, "cannot be after today")
    end
  end
end
