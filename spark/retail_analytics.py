#Part 3: Apache Spark (Big Data Processing)
from pyspark.sql import SparkSession
from pyspark.sql.functions import (
    col,
    count,
    sum,
    month,
    date_format
)

spark = SparkSession.builder \
    .appName("Retail Analytics Pipeline") \
    .getOrCreate()


#Load data from:
#Sales_data.csv
df = spark.read.csv(
    "data/sales_data.csv",
    header=True,
    inferSchema=True
)

print("SALES DATA")
df.show()

print("DATA SCHEMA")
df.printSchema()


#Write queries to identify: 
#Identify most frequently purchased products in the dataset (Most popular product)
print("MOST FREQUENTLY PURCHASED PRODUCTS")

product_frequency = df.groupBy("product_id") \
    .agg(sum("quantity").alias("total_quantity_sold")) \
    .orderBy(col("total_quantity_sold").desc())

product_frequency.show()


#Analyze how sales change over time by calculating the total sales amount for each month.
print("MONTHLY SALES")

monthly_sales = df.withColumn(
    "month",
    date_format(col("timestamp"), "yyyy-MM")
).groupBy("month") \
    .agg(sum("amount").alias("total_sales")) \
    .orderBy("month")

monthly_sales.show()


#Which months have the highest sales
print("HIGHEST-SALES MONTH")

monthly_sales.orderBy(
    col("total_sales").desc()
).show(1)


#Find customers who have spent more than $1500 in total.

print("CUSTOMERS SPENDING OVER $1,500")

customer_spending = df.groupBy("customer_id") \
    .agg(sum("amount").alias("total_spending")) \
    .filter(col("total_spending") > 1500) \
    .orderBy(col("total_spending").desc())

customer_spending.show()

