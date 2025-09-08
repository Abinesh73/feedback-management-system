import redis

def test_redis():
    try:
        # connect to Redis (default settings)
        r = redis.Redis(host="localhost", port=6379, db=0, decode_responses=True)

        # write a key
        r.set("test_key", "hello_redis", ex=10)  # expires in 10s

        # read the key
        value = r.get("test_key")

        print("✅ Redis connection OK!")
        print("Stored value:", value)

    except Exception as e:
        print("❌ Redis test failed:", str(e))

if __name__ == "__main__":
    test_redis()
