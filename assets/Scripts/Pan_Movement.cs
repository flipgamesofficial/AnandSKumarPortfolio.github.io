using System;
using Unity.Mathematics;
using UnityEngine;
using UnityEngine.InputSystem;

public class Pan_Movement : MonoBehaviour
{
    private Vector3 _panMovement;
    private Vector3 _position,_panRotation;
    private float _startingY;
    public float speed;
    private Camera _camera;
    public GameObject rotationController;
    private Rigidbody _rotationControllerRb;
    private bool _movement;

    private void Awake()
    {
        _camera = Camera.main;
        _rotationControllerRb = rotationController.GetComponent<Rigidbody>();
    }
    
    public void Movement(InputAction.CallbackContext context)
    {
        _panMovement  = context.ReadValue<Vector2>();
        if (_camera == null) return;
        var converted = _camera.ScreenToViewportPoint(new Vector3(_panMovement.x, _panMovement.y, _panMovement.z));
        var pos = _rotationControllerRb.position;
        var rot = _rotationControllerRb.rotation;
        pos.z = (-converted.x + 0.5f) * 2;
        pos.x = converted.y;
        rot.z = (converted.y - 0.2f)/2;
        _rotationControllerRb.MovePosition(pos);
        _rotationControllerRb.MoveRotation(rot.normalized);

    }       
}
