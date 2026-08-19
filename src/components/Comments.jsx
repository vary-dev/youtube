import { ThumbsUp, ThumbsDown } from "lucide-react"

const comments = [
  {
    id: 1,
    name: "Alex",
    avatar: "https://i.pravatar.cc/100?img=10",
    text: "This tutorial was really helpful!",
    likes: 124,
  },
  {
    id: 2,
    name: "David",
    avatar: "https://i.pravatar.cc/100?img=11",
    text: "I've been looking for something like this. Great explanation.",
    likes: 87,
  },
  {
    id: 3,
    name: "Sarah",
    avatar: "https://i.pravatar.cc/100?img=12",
    text: "Very clear and easy to follow.",
    likes: 45,
  },
]

function Comments() {
  return (
    <section className="mt-8">

      <h2 className="text-xl font-bold mb-6">
        Comments
      </h2>

      {/* Add comment */}
      <div className="flex gap-3 mb-8">

        <div className="w-10 h-10 rounded-full bg-gray-300 shrink-0" />

        <input
          type="text"
          placeholder="Add a comment..."
          className="flex-1 border-b border-gray-300 outline-none py-2 focus:border-black"
        />

      </div>

      {/* Comments */}
      <div className="space-y-7">

        {comments.map((comment) => (

          <div
            key={comment.id}
            className="flex gap-4"
          >

            <img
              src={comment.avatar}
              alt={comment.name}
              className="w-10 h-10 rounded-full"
            />

            <div>

              <p className="font-semibold text-sm">
                {comment.name}
              </p>

              <p className="mt-1 text-sm leading-6">
                {comment.text}
              </p>

              <div className="flex items-center gap-3 mt-2">

                <button className="flex items-center gap-1 text-sm">
                  <ThumbsUp size={16} />
                  {comment.likes}
                </button>

                <button>
                  <ThumbsDown size={16} />
                </button>

                <button className="text-sm font-medium">
                  Reply
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  )
}

export default Comments