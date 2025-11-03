import axios from "axios";
import { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";
import { Review } from "../../interfaces";
import { ReviewSectionProps } from "../../interfaces";


const ReviewSection: React.FC<ReviewSectionProps> = ({ propertyId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(`/api/properties/${propertyId}/reviews`);
        setReviews(response.data);
      } catch (err) {
        setError("Failed to load reviews.");
        console.error("Error fetching reviews:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [propertyId]);

  if (loading) return <p>Loading reviews...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (reviews.length === 0) return <p>No reviews yet.</p>;

  return (
    <div className="mt-8 space-y-8">
      {/* Overall Rating */}
      <div className="flex items-center gap-2 text-lg">
        <FaStar className="text-yellow-500 text-xl" />
        <span className="font-semibold text-gray-900 text-xl">
          {(
            reviews.reduce((total, r) => total + r.rating, 0) / reviews.length
          ).toFixed(2)}
        </span>
        <span className="text-gray-500 font-medium">
          ({reviews.length} reviews)
        </span>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 mt-4">
        {reviews.map((review) => (
          <div key={review.id} className="flex gap-4">
            <img
              src={review.avatar}
              alt={review.name}
              className="w-14 h-14 rounded-full object-cover"
            />

            <div className="flex flex-col">
              <p className="font-semibold text-gray-900">{review.name}</p>
              <p className="text-sm text-gray-500">{review.experience}</p>

              <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                <span>{review.date}</span>
                <span>•</span>
                <span className="text-gray-500">{review.stay}</span>
              </div>

              <p className="mt-2 text-gray-700 leading-relaxed">
                {review.comment}
              </p>
            </div>
          </div>
        ))}
      </div>

      <hr className="mt-8 border-gray-200" />
    </div>
  );
};

export default ReviewSection;
