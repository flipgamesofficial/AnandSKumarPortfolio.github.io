using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.U2D.Animation;
using UnityEngine.UIElements;
using Image = UnityEngine.UI.Image;
using Random = UnityEngine.Random;

public class Player : MonoBehaviour
{
    public float jumpMin = .1f;
    public float jumpMax = 2f;
    public Vector3 direction,mousepos, firstBpos;
    public Transform rayCastStart;
    public LayerMask obstacleMask;
    public float jumpForce, min , max, chargeRate = 5f;
    public Rigidbody2D rb;
    public SpriteSkin skinData;
    private Quaternion _boneRotation,_targetRotation;
    public bool groundCheck;
    public AudioClip jumpSound, fallSound;
    public GameObject healthBar;
    private Image _bar;
    public float health;
    private float _velocity;
    public float[] _velocityArray = new float[2];
    private int _i; 
    public bool _hit;
    
    private void Start()
    {
        rb = GetComponent<Rigidbody2D>();
        firstBpos = skinData.boneTransforms[1].localPosition;
        _bar = healthBar.GetComponent<Image>();
        health = 1;
        _i = 0;
    }

    private void Update()
    {
        _bar.fillAmount = health;
        
        if (Input.GetMouseButtonDown(0))
        {
            jumpForce = 0f;
        }
        
        if (Input.GetMouseButton(0) && groundCheck)
        {
            jumpForce += Time.deltaTime*chargeRate;
            jumpForce = Mathf.Clamp(jumpForce, jumpMin, jumpMax);
            skinData.boneTransforms[1].localPosition = Vector3.Lerp(skinData.boneTransforms[1].localPosition, Vector3.up, Time.deltaTime);
        } 

        if (Input.GetMouseButtonUp(0) && groundCheck)
        {
            rb.AddForce(direction * jumpForce, ForceMode2D.Impulse);
            skinData.boneTransforms[1].localPosition = firstBpos;
            float pitch = Random.Range(.5f, 1.5f);
            AudioManager.Instance.PlaySfx(jumpSound,transform,.5f, pitch);
        }

        if (!groundCheck)
        {
            _velocity = rb.linearVelocityY;
            _velocityArray[_i] = _velocity;
            _i++;
            _i %= _velocityArray.Length;
        }

        if (rb.linearVelocity.y >= -30 && _hit)
        {
            var damageValue = Mathf.Clamp01(Mathf.InverseLerp(-30,-60,_velocityArray[0]));
            health -= damageValue;
            _hit = false;
        }
        
        mousepos = Camera.main.ScreenToWorldPoint(Input.mousePosition);
        mousepos.z = transform.position.z;
        direction = (mousepos - transform.position).normalized;
        
        float angle = Mathf.Atan2(direction.y, direction.x) * Mathf.Rad2Deg;
        angle = Mathf.Clamp(angle, min, max);
        skinData.boneTransforms[1].localRotation = Quaternion.Euler(0, 0, angle-90);
        groundCheck = Physics2D.CircleCast(rayCastStart.position, 1,Vector2.up, 1,obstacleMask);
    }

    private void OnCollisionEnter2D(Collision2D other)
    {
        _hit = true;
    }
}