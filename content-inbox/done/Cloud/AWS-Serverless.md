# Day 1: Cloud - AWS Serverless

## Lesson: Lambda, API Gateway, and DynamoDB

**Duration:** 55 min
**Difficulty:** intermediate

---

**Description:**
Build serverless applications on AWS. Create Lambda functions triggered by API Gateway, store data in DynamoDB, use IAM roles for least privilege, and handle cold starts and concurrency.

---

**Key points:**
- Lambda: event-driven, scales automatically; mind cold starts
- API Gateway: REST or HTTP API; integrates with Lambda
- DynamoDB: key-value/document store; design for access patterns
- IAM: grant Lambda execution role; never put credentials in code

---

**Summary:**
Serverless = no server management. Lambda runs code on demand. DynamoDB is schemaless; design keys for your queries. API Gateway is the entry point.

---

**Pitfalls to avoid:**
- Not setting Lambda timeout—default 3s may be too low
- DynamoDB hot partitions from poor key design
- Putting secrets in env vars instead of Secrets Manager
- Synchronous invocation limits (default 1000 concurrent)

---

**Code example:**
```python
import boto3
import json

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Users')

def lambda_handler(event, context):
    body = json.loads(event.get('body', '{}'))
    user_id = body.get('userId')
    name = body.get('name')
    if not user_id or not name:
        return {'statusCode': 400, 'body': json.dumps({'error': 'Missing fields'})}
    table.put_item(Item={'userId': user_id, 'name': name})
    return {'statusCode': 201, 'body': json.dumps({'userId': user_id})}
```

---

**Exercise:**
Create a Lambda that receives POST with {name, email}, writes to DynamoDB, and returns 201. Expose via API Gateway HTTP API. Add IAM policy for DynamoDB PutItem. Test with curl.

---

**Quiz:**
- Q: What is a Lambda cold start? | First invocation loads runtime and code* | Server crash | Timeout
- Q: API Gateway integrates with Lambda via what? | Integration (proxy or custom)* | Direct | SQS only
- Q: DynamoDB partition key determines what? | How data is distributed and accessed* | Cost | Speed only
- Q: Where should Lambda get AWS credentials? | IAM execution role* | Env vars | Code
- Q: DynamoDB is what type of database? | NoSQL key-value/document* | Relational | Graph
- Q: Lambda concurrent executions default limit? | 1000 per account (regional)* | Unlimited | 100
- Q: API Gateway can do what? | Auth, throttling, request validation* | Run code | Store data
- Q: Hot partition in DynamoDB means what? | One partition gets disproportionate traffic* | High cost | Slow query

---

**Resources:**
- https://docs.aws.amazon.com/lambda/
- https://docs.aws.amazon.com/apigateway/
- https://docs.aws.amazon.com/dynamodb/
